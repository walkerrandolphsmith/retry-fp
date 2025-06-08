async function retry<T>(
  asyncWorkFn: () => Promise<T>,
  untilFn: (workOutput?: T, error?: any) => boolean,
  getNextTickFn: () => number,
): Promise<{ workOutput?: T; error?: any }> {
  let attempt = 0
  while (true) {
    const delayMs = getNextTickFn()
    if (delayMs > 0) await new Promise(r => setTimeout(r, delayMs))

    let workOutput: T | undefined
    let error: any | undefined

    try {
      workOutput = await asyncWorkFn()
      error = undefined
    } catch (err) {
      error = err
      workOutput = undefined
    }

    if (untilFn(workOutput, error)) {
      return { workOutput, error }
    }

    attempt++
  }
}

export default retry
export { default as untilHttpStatusOk } from './predicates/untilHttpStatusOk'
export { default as withJitter } from './getNextTick/withJitter'
export { default as advanceFirstAttempt } from './getNextTick/advanceFirstAttempt'
export { default as withExponentialDecay } from './getNextTick/withExponentialDecay'
export { default as untilMaxAttempts } from './predicates/untilMaxAttempts'
export { default as everyNSeconds } from './getNextTick/everyNSeconds'
export { default as untilForever } from './predicates/untilForever'
