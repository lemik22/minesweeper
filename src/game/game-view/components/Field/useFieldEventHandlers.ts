import type { GameInteraction } from "@/game/game-interaction/GameInteraction";
import type { CellMouseInteractionEvent, CellTouchOrPenInteractionEvent } from "@/game/game-interaction/types/CellInteractionEvent";
import type { GameSession } from "@/game/game-session/GameSession";
import { getMouseInfo } from "@/game/mouse-info";
import type React from "react";
import { useMemo } from "react";

const POINTER_TO_CELL_MOUSE_EVENT_NAME: Partial<
  Record<string, CellMouseInteractionEvent['name']>
> = {
  pointerdown: 'PRESS',
  pointerup: 'RELEASE',
  pointerover: 'ENTER',
  pointerout: 'LEAVE',
}

let currentPointerType: 'mouse' | 'touch' | 'pen'

export function useFieldEventHandlers(gameSession: GameSession)  {
  return useMemo(() => {
    const { gameInteraction } = gameSession
    
    return {
      onDragStart: (e: React.DragEvent) => e.preventDefault(),
      
      onContextMenu: (e: React.MouseEvent) => {
        e.preventDefault()
        handleCellEvent(e, gameInteraction)
      },
      onClick: (e: React.MouseEvent) => handleCellEvent(e, gameInteraction),
      
      onPointerDown: (e: React.PointerEvent) => handleCellEvent(e, gameInteraction),
      onPointerUp: (e: React.PointerEvent) => handleCellEvent(e, gameInteraction),
      onPointerOver: (e: React.PointerEvent) => handleCellEvent(e, gameInteraction),
      onPointerOut: (e: React.PointerEvent) => handleCellEvent(e, gameInteraction),
    }
  }, [gameSession])
}


function handleCellEvent(
  e: React.PointerEvent | React.MouseEvent,
  gameInteraction: GameInteraction
) {
  const target = e.target as HTMLElement
  const cellId = Number(target.dataset.cellId)
  if (!Number.isFinite(cellId)) return
  
  const isPointerEvent = 'pointerType' in e 
  
  if (isPointerEvent && e.type === 'pointerdown') {
    currentPointerType = e.pointerType
  }
  
  let interactionEvent = null
  
  if (isPointerEvent) {
    if (currentPointerType === 'mouse') {
      interactionEvent = mouseToInteractionEvent(e)
    }
  }
  else {
    if ( currentPointerType === 'touch' || currentPointerType === 'pen') {
      interactionEvent = touchOrPenToInteractionEvent(e)
    }
  }
  
  if (interactionEvent === null) return
  gameInteraction.sendCellEvent(cellId, interactionEvent)
}

function mouseToInteractionEvent(
  e: React.PointerEvent
): CellMouseInteractionEvent | null {
  const mouseInfo = getMouseInfo(e)
  
  let eventName = POINTER_TO_CELL_MOUSE_EVENT_NAME[e.type]
  if (!eventName) return null
  
  return { type: 'MOUSE', name: eventName, mouseInfo }
}

function touchOrPenToInteractionEvent(
  e: React.MouseEvent
): CellTouchOrPenInteractionEvent | null {
  const type = currentPointerType === 'touch' ? 'TOUCH' : 'PEN'
  switch (e.type) {
    case 'click': return { type, name: 'FAST_PRESS' }
    case 'contextmenu': return { type, name: 'LONG_PRESS' }
    default: return null
  }
}

// async function touchOrPenToInteractionEvent(
  //   e: React.PointerEvent
  // ): Promise<CellTouchOrPenInteractionEvent | null> {
    //   const interactionEventType = e.pointerType === 'touch' ? 'TOUCH' : 'PEN'
    
    //   return new Promise(async (res) => {
//     switch (e.type) {
//       case 'pointerdown':
//         // notifer.outputSuccess('before')
//         const onTimeout = () => {
//           pressTimerId = null
//           // notifer.outputSuccess('before')
//           // navigator.vibrate(50)
//           // notifer.outputSuccess('after')
          
//           res({ type: interactionEventType, name: 'LONG_PRESS' })
//         }
        
//         const { promise, getTimerId } = timer(onTimeout, 500)
        
//         pressTimerId = getTimerId()
//         await promise.then(() => res(null))
//         break
        
//       case 'pointerup':
//         if (pressTimerId) {
//           clearTimeout(pressTimerId)
//           res({ type: interactionEventType, name: 'FAST_PRESS' })
//         }
//         break
//       case 'pointerout':
//         if (pressTimerId) {
//           clearTimeout(pressTimerId)
//         }
//     }
//   })
// }