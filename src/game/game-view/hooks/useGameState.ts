import type { GameSession } from '@/game/game-session/GameSession';
import { useCallback, useSyncExternalStore } from 'react';

export function useGameModelSnapshot(gameSession: GameSession) {
  const gameModel = gameSession.gameModel
  
  const subscribe = useCallback(
    (cb: () => void) => gameModel.subscribe(cb),
    [gameModel]
  );
  
  const getSnapshot = useCallback(
    () => gameModel.getSnapshot(),
    [gameModel]
  );
  
  return useSyncExternalStore(subscribe, getSnapshot);
}