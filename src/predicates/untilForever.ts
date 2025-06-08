function untilForever<T>() {
  return (_workOutput?: T, _error?: Error) => false
}

export default untilForever
