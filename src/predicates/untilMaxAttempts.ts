function untilMaxAttempts(maxAttempts: number) {
  let attempt = 0
  return (workOutput?: unknown, _error?: Error) => {
    attempt++
    return attempt >= maxAttempts
  }
}

export default untilMaxAttempts
