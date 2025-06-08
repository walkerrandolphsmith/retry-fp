function withJitter(maxJitter: number) {
  return () => Math.floor(Math.random() * maxJitter)
}

export default withJitter
