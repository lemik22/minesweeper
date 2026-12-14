import styles from './Field.module.css'
import { Cell } from "../Cell/Cell";
import { useFieldEventHandlers } from './useFieldEventHandlers';
import { useCellProps } from './useCellProps';
import clsx from 'clsx';
import type { GameSession } from '@/game/game-session/GameSession';

type Props = {
  gameSession: GameSession;
  className?: string;
  style?: React.CSSProperties;
}

export function Field({ gameSession, className, style }: Props) {
  const handlers = useFieldEventHandlers(gameSession)
  const cellPropsList = useCellProps(gameSession)
  
  const gameConfig = gameSession.config
  
  return (
    <div
      className={clsx(className, styles['field'])}
      draggable={false}
      {...handlers}
      style={{
        ...style,
        display: "grid",
        gridTemplateRows: `repeat(${gameConfig.rows}, 1fr)`,
        gridTemplateColumns: `repeat(${gameConfig.cols}, 1fr)`,
      }}
    >
      {cellPropsList.map((props) => (
        <Cell
          key={props.id}
          {...props}
        />
      ))}
    </div>
  );
}
