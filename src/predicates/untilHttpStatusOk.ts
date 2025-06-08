function untilHttpStatusOk<T = any>(
  statusCheckFn: (workOutput?: T) => boolean = workOutput =>
    (workOutput as Partial<{ status: number }>)?.status === 200,
) {
  return (workOutput?: T, error?: Error) => !error && statusCheckFn(workOutput)
}

export default untilHttpStatusOk
