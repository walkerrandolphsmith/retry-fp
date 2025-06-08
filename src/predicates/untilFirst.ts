function untilFirst<T = unknown>(
  ...untilFns: ((workOutput?: T, error?: Error) => boolean)[]
) {
  return (workOutput?: T, error?: Error) => {
    for (const fn of untilFns) {
      if (fn(workOutput, error)) {
        return true
      }
    }
    return false
  }
}

export default untilFirst
