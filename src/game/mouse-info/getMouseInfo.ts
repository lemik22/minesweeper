import type { MouseInfo } from "@/game/mouse-info"
import { getPressedMouseButton, getTriggeredMouseButton } from "./mousePressTracker";


export function getMouseInfo(
  e: React.MouseEvent
): MouseInfo {
  const triggeredButton = getTriggeredMouseButton(e) 
  const pressedButton = getPressedMouseButton()
  return {
    triggeredButton,
    pressedButton
  }
}