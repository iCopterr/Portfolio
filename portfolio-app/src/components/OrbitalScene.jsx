import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { AdditiveBlending, DoubleSide, MathUtils } from 'three'

const planetVertex = `
  varying vec3 surfacePoint;
  varying vec3 surfaceNormal;

  void main() {
    surfacePoint = normalize(position);
    surfaceNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const planetFragment = `
  varying vec3 surfacePoint;
  varying vec3 surfaceNormal;

  void main() {
    vec3 point = surfacePoint;
    vec3 normal = normalize(surfaceNormal);
    float current = sin(point.y * 13.0 + sin(point.x * 4.0 + point.z * 6.0) * 1.15);
    float wisps = sin(point.y * 45.0 + sin(point.z * 12.0 + point.x * 7.0) * 1.7) * 0.12;
    float band = smoothstep(-0.75, 0.85, current * 0.75 + wisps);
    float light = max(dot(normal, normalize(vec3(-0.57, 0.64, 0.66))), 0.0);
    float daylight = pow(light, 0.82);
    float rim = pow(1.0 - max(normal.z, 0.0), 3.0);
    vec3 gas = mix(vec3(0.19, 0.25, 0.52), vec3(0.46, 0.58, 0.88), band);
    vec3 shadow = vec3(0.067, 0.071, 0.17);
    vec3 color = mix(shadow, gas, daylight);
    color += rim * (0.15 + 0.52 * daylight) * vec3(0.31, 0.42, 0.81);
    gl_FragColor = vec4(color, 1.0);
  }
`

const ringVertex = `
  varying vec2 ringPoint;

  void main() {
    ringPoint = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const ringFragment = `
  varying vec2 ringPoint;

  void main() {
    float distance = length(ringPoint);
    float edge = smoothstep(1.68, 1.89, distance) * (1.0 - smoothstep(2.40, 2.63, distance));
    float gap = 1.0 - 0.82 * smoothstep(2.13, 2.18, distance) * (1.0 - smoothstep(2.23, 2.29, distance));
    float lines = (0.72 + 0.17 * sin(distance * 92.0) + 0.11 * sin(distance * 216.0));
    float glow = 0.74 + 0.24 * normalize(ringPoint).y;
    vec3 dust = mix(vec3(0.43, 0.46, 0.78), vec3(0.65, 0.84, 0.98), smoothstep(1.82, 2.33, distance));
    gl_FragColor = vec4(dust * glow, edge * gap * lines * 0.75);
  }
`

function makeDust(count) {
  const positions = new Float32Array(count * 3)
  let seed = 1741

  function random() {
    seed = (seed * 48271) % 2147483647
    return seed / 2147483647
  }

  for (let index = 0; index < count; index++) {
    const angle = random() * Math.PI * 2
    const distance = 2.8 + random() * 3.8
    positions[index * 3] = Math.cos(angle) * distance
    positions[index * 3 + 1] = Math.sin(angle) * distance
    positions[index * 3 + 2] = -2.4 + random() * 3.6
  }

  return positions
}

const cameraPresets = {
  orbit: { x: 0, y: 0, z: 9.8, tilt: .1, yaw: 0, bank: -.28 },
  rings: { x: 2.3, y: -.6, z: 8.2, tilt: -.36, yaw: .62, bank: .48 },
  clouds: { x: -.85, y: .75, z: 6.4, tilt: .25, yaw: -.4, bank: -.59 },
}

function FlightScene({ flightRef, onReady, onFailure, compact, cameraView }) {
  const worldRef = useRef(null)
  const surfaceRef = useRef(null)
  const moonOrbitRef = useRef(null)
  const dustRef = useRef(null)
  const gl = useThree(state => state.gl)
  const dust = useMemo(() => makeDust(compact ? 90 : 180), [compact])

  useEffect(() => {
    const canvas = gl.domElement
    function onContextLost(event) {
      event.preventDefault()
      onFailure()
    }

    canvas.addEventListener('webglcontextlost', onContextLost)
    onReady(true)
    return () => {
      canvas.removeEventListener('webglcontextlost', onContextLost)
      onReady(false)
    }
  }, [gl, onFailure, onReady])

  useFrame(({ camera }, frameDelta) => {
    const delta = Math.min(frameDelta, .05)
    const { x, y, travel } = flightRef.current
    const view = cameraPresets[cameraView]
    camera.position.x = MathUtils.damp(camera.position.x, view.x + x * .62 + travel * .85, 4.8, delta)
    camera.position.y = MathUtils.damp(camera.position.y, view.y - y * .42 + travel * .52, 4.8, delta)
    camera.position.z = MathUtils.damp(camera.position.z, view.z - travel * 1.35, 4.8, delta)
    camera.lookAt(0, 0, 0)

    worldRef.current.position.y = travel * .68
    worldRef.current.rotation.x = MathUtils.damp(worldRef.current.rotation.x, view.tilt + y * .16 - travel * .26, 4.8, delta)
    worldRef.current.rotation.y = MathUtils.damp(worldRef.current.rotation.y, view.yaw + x * .22 + travel * .36, 4.8, delta)
    worldRef.current.rotation.z = MathUtils.damp(worldRef.current.rotation.z, view.bank, 4.8, delta)
    surfaceRef.current.rotation.y += delta * .18
    moonOrbitRef.current.rotation.y += delta * .37
    dustRef.current.rotation.z -= delta * .034
  })

  return (
    <>
      <ambientLight intensity={.85} color="#a1a8ee" />
      <directionalLight position={[-3, 4, 5]} intensity={2.5} color="#badcff" />
      <group ref={worldRef} rotation={[.1, 0, -.28]}>
        <mesh ref={surfaceRef} rotation={[0, .5, -.13]}>
          <sphereGeometry args={[1.49, compact ? 36 : 56, compact ? 28 : 40]} />
          <shaderMaterial vertexShader={planetVertex} fragmentShader={planetFragment} />
        </mesh>
        <mesh rotation={[-1.13, 0, -.06]}>
          <ringGeometry args={[1.68, 2.63, compact ? 64 : 100]} />
          <shaderMaterial vertexShader={ringVertex} fragmentShader={ringFragment} transparent depthWrite={false} side={DoubleSide} />
        </mesh>
        <group ref={moonOrbitRef} rotation={[0, .58, -.12]}>
          <mesh position={[2.42, .68, -.1]}>
            <sphereGeometry args={[.16, 18, 12]} />
            <meshStandardMaterial color="#788cb7" roughness={.82} />
          </mesh>
        </group>
      </group>
      <points ref={dustRef}>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[dust, 3]} /></bufferGeometry>
        <pointsMaterial color="#b4c6ff" size={compact ? .025 : .019} transparent opacity={.56} sizeAttenuation depthWrite={false} blending={AdditiveBlending} />
      </points>
    </>
  )
}

export default function OrbitalScene({ flightRef, running, compact, onReady, onFailure, cameraView }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 9.8], fov: 34, near: .1, far: 30 }}
      dpr={compact ? 1 : [1, 1.45]}
      frameloop={running ? 'always' : 'demand'}
      gl={{ alpha: true, antialias: !compact, powerPreference: 'low-power' }}
      fallback={null}
    >
      <FlightScene cameraView={cameraView} flightRef={flightRef} onReady={onReady} onFailure={onFailure} compact={compact} />
    </Canvas>
  )
}
