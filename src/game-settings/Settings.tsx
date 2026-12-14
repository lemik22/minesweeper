import styles from './Settings.module.css'
import { GameScaleSelect } from './components/GameScaleSelect/GameScaleSelect'
import { DifficultyMenu } from "./components/DifficultyMenu/DifficultyMenu"
import { useGameSessionStore } from '@/game/game-session/useGameSessionStore'

export function Settings() {
  const { startNewSession } = useGameSessionStore()
  
  return (
    <div className={styles['settings']}>
      <DifficultyMenu onSelect={startNewSession}/>
      
      <GameScaleSelect />
    </div>
  )
}
