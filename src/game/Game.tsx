import styles from './Game.module.css'
import { Field } from "@/game/game-view/components/Field/Field";
import { TopPanel } from "@/game/game-view/components/TopPanel/TopPanel";
import { Border } from './game-view/components/Border/Border';
import { useGameScaleStore } from './game-view/hooks/useGameScaleStore';
import { useGameSessionStore } from './game-session/useGameSessionStore';

export function Game() {
  const { gameScale } = useGameScaleStore()
  const { gameSession } = useGameSessionStore()
  
  if (!gameSession) return null
  
  const gameFrameWidth = gameScale * 0.5
  const gameBorderWidth = gameScale * 0.1 
  const gameItemBorderWidth = gameScale * 0.15
  
  return (
    <div className={styles['game-wrapper']}>
      <Border width={gameBorderWidth} >
        <div
          className={styles['game']}
          style={{
            padding: gameFrameWidth,
            gap: gameFrameWidth
          }}
        >
          <Border width={gameItemBorderWidth} variant='inverse'>
            <TopPanel gameSession={gameSession} />
          </Border>
          <Border width={gameItemBorderWidth} variant='inverse'>
            <Field gameSession={gameSession} />
          </Border>
        </div>
      </Border>
    </div>
  )
}
