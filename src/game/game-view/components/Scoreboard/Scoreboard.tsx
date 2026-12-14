import clsx from 'clsx';
import styles from './Scoreboard.module.css';

type Props = {
  value: number;
}

const EMPTY_CELL_NAME = 'empty'
const MINUS_CELL_NAME = 'minus'
const SCOREBOARD_MIN_WIDTH = 3

export function Scoreboard({ value }: Props) {
  if (!Number.isFinite(value)) return null
  
  const cellNames = value
    .toString()
    .padStart(SCOREBOARD_MIN_WIDTH, ' ')
    .split('')
    .map((char) => {
      if (char === ' ') return EMPTY_CELL_NAME
      if (char === '-') return MINUS_CELL_NAME
      return `num-${char}`
    })
  
  return (
    <div className={styles['scoreboard']}>
      {cellNames.map((name, index) => (
        <div
          key={index}
          className={clsx(styles['score-item'], styles[name])}
        />
      ))}
    </div>
  )
}