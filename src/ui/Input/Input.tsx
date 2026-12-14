import styles from './Input.module.css'
import { AdaptiveText } from '../AdaptiveText/AdaptiveText'
import clsx from 'clsx';

type Props = {
  label: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => void;
  isValid?: boolean;
}

export function Input({ label, value, onChange, isValid = true }: Props) {
  return (
    <label className={styles.inputLabel}>
      <AdaptiveText text={label + ':'}/>
      <input
        className={
          clsx({
            [styles['input']]: true,
            [styles['invalid']]: !isValid
          })
        }
        type="text"
        value={value}
        onChange={onChange}
      />
    </label>
  )
}
