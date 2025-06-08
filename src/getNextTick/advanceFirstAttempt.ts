function advanceFirstAttempt(getNextTick: () => number) {
  let attempt = 0
  return () => (attempt++ === 0 ? 0 : getNextTick())
}

export default advanceFirstAttempt
