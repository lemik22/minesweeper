import type { DifficultyParams } from '@/game/game-logic'
import styles from './DefaultConfig.module.css'
import { Button } from '@/ui/Button/Button'

type Props = {
  onSelect: (params: DifficultyParams) => void
  onToggleCustomConfig: () => void
}

export function DefaultConfig({ onSelect, onToggleCustomConfig }: Props) {
  return (
    <div className={styles.defaultConfig}>
      <Button text='Easy' onClick={() => onSelect( { name: 'easy' } )}/>
      <Button text='Medium' onClick={() => onSelect( { name: 'medium' } )}/>
      <Button text='Hard' onClick={() => onSelect( { name: 'hard' } )}/>
      <Button text='Custom' onClick={onToggleCustomConfig}/>
    </div>
  )
}