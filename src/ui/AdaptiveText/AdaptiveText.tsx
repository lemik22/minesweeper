import clsx from 'clsx'
import styles from './AdaptiveText.module.css'

type Props = {
  text: string
} & React.ComponentProps<'p'>

export function AdaptiveText({ text, className, ...attributes }: Props) {
  return (
    <p
      className={clsx(styles.text, className)}
      {...attributes}
    >
      {text}
    </p>
  )
}