import type { CellModelSnapshot } from '@/game/game-logic/CellModel';
import styles from './Cell.module.css'
import clsx from "clsx";
import { useSyncExternalStore } from 'react';
import type { CellPressSnapshot } from '@/game/game-interaction/CellPressStore'

export type CellProps = {
  id: number;
  size: number;
  subscribeToModel: (cb: () => void) => () => void;
  getModelSnapshot: () => CellModelSnapshot;
  subscribeToPressStore: (cb: () => void) => () => void;
  getPressStoreSnapshot: () => CellPressSnapshot;
}

export function Cell({
  id,
  size,
  subscribeToModel,
  getModelSnapshot,
  subscribeToPressStore,
  getPressStoreSnapshot
}: CellProps) {
  const modelSnapshot: CellModelSnapshot = useSyncExternalStore(
    subscribeToModel,
    getModelSnapshot
  )
  
  const pressStoreSnapshot: CellPressSnapshot = useSyncExternalStore(
    subscribeToPressStore,
    getPressStoreSnapshot
  )
  
  function deriveStyles(): string {
    const modelState = modelSnapshot.state
    if (modelState === 'revealed') {
      const modelInfo = modelSnapshot.info
      
      return modelInfo.isMine
        ? styles[modelInfo.mineType]
        : styles[`num_${modelInfo.adjacentMines}`]
    }
    
    else if (modelState === 'flagged') return styles['flagged']
    
    else if (modelState === 'hidden') {
      switch (pressStoreSnapshot.state) {
        case 'idle': return styles['closed']
        case 'left-pressed': return styles['pressed']
        case 'chord-pressed': return styles['pressed']
      }
    }
    
    return ''
  }
  
  return (
    <div
      data-cell-id={id}
      style={{
        width: size,
        height: size,
      }}
      className={clsx([styles['cell'], deriveStyles()])}
    />
  )
}