import styles from './DifficultyMenu.module.css'
import { useState } from 'react'
import { DefaultConfig } from './DefaultConfig/DefaultConfig'
import { CustomConfig } from './CustomConfig/CustomConfig'
import type { DifficultyParams } from '@/game/game-logic'

type Props = {
  onSelect: (params: DifficultyParams) => void
}

export function DifficultyMenu({ onSelect }: Props) {
  const [isCustomMenuOpen, setIsCustomMenuOpen] = useState(false)
  
  function toggleCustomConfig() {
    setIsCustomMenuOpen(menu => !menu)
  }
  
  return (
    <div className={styles['configs']}>
      <DefaultConfig
        onSelect={onSelect}
        onToggleCustomConfig={toggleCustomConfig}
      />
      
      <CustomConfig
        onSelect={onSelect}
        isOpen={isCustomMenuOpen}
      />
    </div>
  )
}