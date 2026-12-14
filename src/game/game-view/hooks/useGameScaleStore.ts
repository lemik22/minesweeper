import { create } from 'zustand'

type GameScaleStore = {
  gameScale: number
  setGameScale: (value: number) => void
}

export const useGameScaleStore = create<GameScaleStore>((set) => ({
  gameScale: 60,
  setGameScale: (value: number) => {
    set(() => ({ gameScale: value })) 
  }
}))