export function uiTransition(enabled, duration = .26) {
  return { duration: enabled ? duration : 0, ease: [.22, .71, .26, 1] }
}
