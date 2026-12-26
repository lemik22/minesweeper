import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type GameScaleStore = {
  gameScale: number
  setGameScale: (value: number) => void
}

export const useGameScaleStore = create<GameScaleStore>()(
  persist(
    (set) => ({
      gameScale: 60,
      setGameScale: (value: number) => {
        set(() => ({ gameScale: value })) 
      }
    }),
    { name: 'game-scale' }
  )
)