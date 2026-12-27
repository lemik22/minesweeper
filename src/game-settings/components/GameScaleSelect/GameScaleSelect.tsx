import styles from './GameScaleSelect.module.css'
import { useGameScaleStore } from "@/game/game-view/hooks/useGameScaleStore"

export function GameScaleSelect() {
  const { gameScale, setGameScale } = useGameScaleStore()
  const optionValues = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
  
  return (
    <select
      className={styles['select']}
      value={`${gameScale}`}
      onChange={(e) => setGameScale(Number(e.target.value))}
    >
      {optionValues.map((value, index) => (
        <option
          key={index}
          value={value}
        >
          {'🔎 '+value}
        </option>
      ))}
    </select>
  )
}