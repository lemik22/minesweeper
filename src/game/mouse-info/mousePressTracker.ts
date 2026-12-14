import type { MouseButton, PressedMouseButton, TriggeredMouseButton } from "@/game/mouse-info"

const LCLICK_CODE = 0
const RCLICK_CODE = 2

let pressedButtons: MouseButton[] = []
let initialized = false

export function init(): void {
  if (initialized || typeof window === 'undefined') return
  initialized = true

  window.addEventListener('mousedown', (e) => {
    const button = getTriggeredMouseButton(e)
    if (button && !pressedButtons.includes(button)) pressedButtons.push(button)
  }, true)

  window.addEventListener('mouseup', (e) => {
    const button = getTriggeredMouseButton(e)
    if (button) pressedButtons = pressedButtons.filter((b) => b !== button)
  }, true)

  window.addEventListener('blur', () => { pressedButtons = [] })
  window.addEventListener('contextmenu', () => { pressedButtons = [] })
}

init()

export function getTriggeredMouseButton(e: Pick<MouseEvent, 'button'>): TriggeredMouseButton {
  switch (e.button) {
    case LCLICK_CODE: return 'left'
    case RCLICK_CODE: return 'right'
    default: return null
  }
}

export const getPressedMouseButton = (): PressedMouseButton => pressedButtons[pressedButtons.length - 1] ?? null
