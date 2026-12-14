import { useEffect, useState } from 'react';
import { useGameModelSnapshot } from '../../hooks/useGameState';
import type { GameSession } from '@/game/game-session/GameSession';

const MS_PER_SECOND = 1000

function msToSec(ms: number) {
  return Math.max(0, Math.floor(ms / MS_PER_SECOND))
}

function getElapsedSeconds(startMs: number): number {
  const elapsedMs = Date.now() - startMs
  return msToSec(elapsedMs)
}

function getDelayUntilNextSecond(startMs: number): number {  
  const elapsedMs = Date.now() - startMs
  const msIntoCurrentSecond = elapsedMs % MS_PER_SECOND
  return MS_PER_SECOND - msIntoCurrentSecond + 5
}

export function useElapsedSeconds(gameSession: GameSession): number {
  const gameModelSnapshot = useGameModelSnapshot(gameSession)
  const startedAt = gameModelSnapshot.startedAt
  const finishedAt = gameModelSnapshot.finishedAt
  
  const [seconds, setSeconds] = useState(0)
  
  useEffect(() => {
    let timeoutId: number
    
    const tick = () => {
      if (finishedAt && startedAt) {
        setSeconds(msToSec(finishedAt - startedAt))
        clearTimeout(timeoutId)
      }
      else if (startedAt) {
        setSeconds(getElapsedSeconds(startedAt))
        timeoutId = setTimeout(tick, getDelayUntilNextSecond(startedAt))
      }
      else {
        setSeconds(0)
        clearTimeout(timeoutId)
      }
    }
    
    tick()
    
    return () => clearTimeout(timeoutId)
  }, [startedAt, finishedAt])
  
  return seconds 
}