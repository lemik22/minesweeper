import clsx from 'clsx'
import styles from './TopPanel.module.css'
import { useGameScaleStore } from '../../hooks/useGameScaleStore';
import { Scoreboard } from '../Scoreboard/Scoreboard';
import { useGameModelSnapshot } from '../../hooks/useGameState';
import { useGameSessionStore } from '@/game/game-session/useGameSessionStore';
import { useElapsedSeconds } from './useElapsedSeconds';
import { Border } from '../Border/Border';
import type { GameSession } from '@/game/game-session/GameSession';

type Props = {
  gameSession: GameSession;
  className?: string;
  style?: React.CSSProperties;
}

export function TopPanel({ gameSession, className, style }: Props) {
  const { restartCurrentGame } = useGameSessionStore()
  const { gameScale } = useGameScaleStore()
  const gameModelSnapshot = useGameModelSnapshot(gameSession)
  const elapsedSeconds = useElapsedSeconds(gameSession)
  
  const panelStyles = {
    ...style,
    padding: gameScale * 0.25 
  }
  const panelItemStyles = {
    height: gameScale * 1.6,
    padding: gameScale * 0.15
  }
  const panelItemBorderWidth = gameScale * 0.08
  
  return (
    <div
      className={clsx(className ,styles['top-panel'])}
      style={panelStyles}
    >
      <Border width={panelItemBorderWidth} variant='inverse'>
        <div
          className={styles['top-panel-item']}
          style={panelItemStyles}
        >
          <Scoreboard value={gameModelSnapshot.remainingFlagsCount} />
          {/* <div
            className={clsx(
              styles['top-panel-icon'],
              styles['mine-icon']
            )}
          /> */}
        </div>
      </Border>
      
      <div
        className={clsx(
          styles['top-panel-item'],
          styles['top-panel-icon'],
          styles['reset-icon']
        )}
        style={panelItemStyles}
        onClick={restartCurrentGame}
      />
      
      <Border width={panelItemBorderWidth} variant='inverse'>
        <div
          className={styles['top-panel-item']}
          style={panelItemStyles}
        >
          {/* <div
            className={clsx(
              styles['top-panel-icon'],
              styles['time-icon']
            )}
          /> */}
          <Scoreboard value={elapsedSeconds}/>
        </div>
      </Border>
    </div>
  )
}
