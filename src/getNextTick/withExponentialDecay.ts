function withExponentialDecay(baseDelay: number) {
  let attempt = 0
  return () => {
    return baseDelay * 2 ** attempt++
  }
}

export default withExponentialDecay
