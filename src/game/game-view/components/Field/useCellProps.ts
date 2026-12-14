import type { GameSession } from "@/game/game-session/GameSession"
import { useGameScaleStore } from "../../hooks/useGameScaleStore"
import type { CellProps } from "../Cell/Cell"
import { useMemo } from "react"

export function useCellProps(gameSession: GameSession): CellProps[] {
  const { gameScale } = useGameScaleStore()
  
  return useMemo(() => {
    const cellCount = gameSession.gameModel.config.cellCount
    return Array
      .from({ length: cellCount }, (_, i) => i)
      .map((cellId) => {
        const { gameModel, gameInteraction } = gameSession
        
        return {
          id: cellId,
          size: gameScale,
          subscribeToModel: (cb) => gameModel.subscribeToCellModel(cellId, cb),
          getModelSnapshot: () => gameModel.getCellModelSnapshot(cellId),
          subscribeToPressStore: (cb) => gameInteraction.subscribeToCellPressStore(cellId, cb),
          getPressStoreSnapshot: () => gameInteraction.getCellPressStoreSnapshot(cellId)
        }
      })
  }, [gameSession, gameScale])
}