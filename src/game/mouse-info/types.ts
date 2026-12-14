export type MouseButton = 'left' | 'right'
export type PressedMouseButton = MouseButton | null
export type TriggeredMouseButton = MouseButton | null

export type MouseInfo = {
  triggeredButton: TriggeredMouseButton;
  pressedButton: PressedMouseButton;
}