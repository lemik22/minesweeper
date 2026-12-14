import styles from './Border.module.css'
import clsx from "clsx";
import {
  cloneElement,
  isValidElement,
  type PropsWithChildren,
  type ReactElement
} from "react"

type Props = PropsWithChildren & {
  width: number;
  variant?: 'default' | 'inverse';
}

export function Border({ width, variant = 'default', children }: Props) {
  if (!isValidElement(children)) return <>{children}</>;
  
  const el = children as ReactElement<{ className?: string, style?: React.CSSProperties }>;
  
  return cloneElement(el, {
    className: clsx(el.props.className, styles[`border-${variant}`]),
    style: {
      ...el.props.style,
      borderWidth: width,
    }
  })
}