import type { MouseInfo } from "@/game/mouse-info/types";

export type CellMouseInteractionEvent = {
  type:'MOUSE';
  name: 'PRESS' | 'RELEASE' | 'ENTER' | 'LEAVE';
  mouseInfo: MouseInfo;
}

export type CellTouchOrPenInteractionEvent = {
  type: 'TOUCH' | 'PEN'; name: 'FAST_PRESS' | 'LONG_PRESS'
}

export type CellInteractionEvent =
  | CellMouseInteractionEvent
  | CellTouchOrPenInteractionEvent