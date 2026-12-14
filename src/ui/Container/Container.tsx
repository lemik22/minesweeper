import clsx from 'clsx'
import styles from './Container.module.css'

type Props = React.ComponentProps<'div'> & {
  variant?: 'default' | 'main-block'
  paddingOn?: 'container' | 'children';
  fullHeight?: boolean;
}

export function Container({
  className,
  variant = 'default',
  paddingOn = 'container',
  fullHeight = false,
  children,
  ...props
}: Props) {
  return (
    <div
      className={clsx(
        styles['container'],
        styles[variant],
        styles['padding-' + paddingOn],
        styles[fullHeight ? 'full-height' : 'auto-height'],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}