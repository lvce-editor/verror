import * as GetCombinedMessage from '../GetCombinedMessage/GetCombinedMessage.ts'
import * as MergeStacks from '../MergeStacks/MergeStacks.ts'

export class VError extends Error {
  declare codeFrame?: unknown
  declare code?: unknown

  constructor(error: unknown, message?: string) {
    const combinedMessage = GetCombinedMessage.getCombinedMessage(
      error,
      message,
    )
    super(combinedMessage)
    this.name = 'VError'
    if (error instanceof Error) {
      this.stack = MergeStacks.mergeStacks(this.stack as string, error.stack)
    }
    const cause = error as {
      readonly codeFrame?: unknown
      readonly code?: unknown
    }
    if (cause.codeFrame) {
      this.codeFrame = cause.codeFrame
    }
    if (cause.code) {
      this.code = cause.code
    }
  }
}
