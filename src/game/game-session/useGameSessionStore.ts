import { create } from 'zustand'
import { GameSession } from "./GameSession"
import { GameConfig, type DifficultyParams } from "../game-logic"

type GameSessionStore = {
  gameSession: GameSession;
  restartCurrentGame: () => void;
  startNewSession: (params: DifficultyParams) => void;
}

export const useGameSessionStore = create<GameSessionStore>((set, get) => ({
  gameSession: new GameSession(new GameConfig({ name: 'easy' })),
  restartCurrentGame: () => {
    const config = get().gameSession.gameModel.config
    if (config) {
      const gameSession = new GameSession(config)
      set(() => ({ gameSession: gameSession }))
    }
  },
  startNewSession: (params: DifficultyParams) => {
    const config = new GameConfig(params)
    const gameSession = new GameSession(config)
    set(() => ({ gameSession: gameSession }))
  }
}))