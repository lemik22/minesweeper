export function timer(cb: () => void, ms: number) {
  let timerId: ReturnType<typeof setTimeout>

  const promise = new Promise<void>(resolve => {
    timerId = setTimeout(() => {
      cb()
      resolve()
    }, ms)
  })

  return {
    promise,
    getTimerId: () => timerId
  }
}
