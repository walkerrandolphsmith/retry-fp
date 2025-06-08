import retry, {
  untilHttpStatusOk,
  withJitter,
  advanceFirstAttempt,
  withExponentialDecay,
  untilMaxAttempts,
  everyNSeconds,
  untilForever,
} from '../index'

describe('public interface', () => {
  test('retry is a function', () => {
    expect(typeof retry).toBe('function')
  })

  test('untilHttpStatusOk is a function', () => {
    expect(typeof untilHttpStatusOk).toBe('function')
  })

  test('withJitter is a function', () => {
    expect(typeof withJitter).toBe('function')
  })

  test('advanceFirstAttempt is a function', () => {
    expect(typeof advanceFirstAttempt).toBe('function')
  })

  test('withExponentialDecay is a function', () => {
    expect(typeof withExponentialDecay).toBe('function')
  })

  test('untilMaxAttempts is a function', () => {
    expect(typeof untilMaxAttempts).toBe('function')
  })

  test('everyNSeconds is a function', () => {
    expect(typeof everyNSeconds).toBe('function')
  })

  test('untilForever is a function', () => {
    expect(typeof untilForever).toBe('function')
  })
})

jest.useRealTimers()

describe('retry', () => {
  afterEach(() => {
    jest.clearAllTimers()
    jest.clearAllMocks()
  })

  test('retries until untilFn returns true for success without error', async () => {
    let attempt = 0
    const asyncWorkFn = jest.fn(async () => {
      attempt++
      if (attempt < 3) {
        const error = new Error('fail')
        throw error
      }
      return { status: 200 }
    })

    const untilFn = (workOutput?: { status: number }, error?: Error) => {
      return Boolean(workOutput)
    }

    const getNextTickFn = () => 0

    const promise = retry<{ status: number }>(
      asyncWorkFn,
      untilFn,
      getNextTickFn,
    )

    const result = await promise

    expect(asyncWorkFn).toHaveBeenCalledTimes(3)
    expect(result.workOutput).toEqual({ status: 200 })
    expect(result.error).toBeUndefined()
  })

  test('stops retrying after max attempts', async () => {
    const error = new Error('fail')
    const asyncWorkFn = jest.fn(async () => {
      throw error
    })

    const untilFn = untilMaxAttempts(3)

    const getNextTickFn = () => 0

    const promise = retry(asyncWorkFn, untilFn, getNextTickFn)

    jest.runAllTimers()

    const result = await promise

    expect(asyncWorkFn).toHaveBeenCalledTimes(3)
    expect(result.workOutput).toBeUndefined()
    expect(result.error).toBe(error)
  })

  function flushPromises() {
    return new Promise(jest.requireActual('timers').setImmediate)
  }

  test('applies delay from getNextTickFn between attempts (fake timers)', async () => {
    jest.useFakeTimers()
    const timestamps: number[] = []
    const mockDateNow = jest.spyOn(Date, 'now')

    let now = 0
    mockDateNow.mockImplementation(() => now)

    const asyncWorkFn = jest.fn(async () => {
      timestamps.push(Date.now())
      throw new Error('fail')
    })

    const untilFn = untilMaxAttempts(2)
    const getNextTickFn = advanceFirstAttempt(() => 1000)

    const retryPromise = retry(asyncWorkFn, untilFn, getNextTickFn)

    await flushPromises()
    expect(asyncWorkFn).toHaveBeenCalledTimes(1)
    expect(timestamps[0]).toBe(0)

    now += 1000
    jest.advanceTimersByTime(1000)
    await flushPromises()
    expect(asyncWorkFn).toHaveBeenCalledTimes(2)
    expect(timestamps[1]).toBe(1000)

    const result = await retryPromise
    expect(result.error).toBeDefined()

    mockDateNow.mockRestore()
  })

  test('retry keeps retrying indefinitely until test ends', async () => {
    const simulateWork = async () => {
      return 'done'
    }
    const asyncWorkFn = jest.fn(simulateWork)

    const untilFn = untilForever()

    const getNextTickFn = () => 100

    const promise = retry(asyncWorkFn, untilFn, getNextTickFn)

    expect(asyncWorkFn).not.toHaveBeenCalled()

    for (let i = 0; i < 5; i++) {
      jest.advanceTimersByTime(100)
      await Promise.resolve()
      jest.runOnlyPendingTimers()
      await Promise.resolve()
    }
    expect(asyncWorkFn).toHaveBeenCalledTimes(5)
  })
})
