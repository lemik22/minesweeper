import styles from './Button.module.css'
import { AdaptiveText } from '@/ui/AdaptiveText/AdaptiveText'

type Props = {
  text: string;
  onClick: () => void;
}

export function Button({ text, onClick }: Props) {
  return (
    <button
      type="button"
      className={styles.button}
      onClick={() => onClick()}
    >
      <AdaptiveText text={text} />
    </button>
  )
}