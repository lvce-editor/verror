import * as NormalizeErrorLine from '../NormalizeErrorLine/NormalizeErrorLine.ts'

export const getCombinedMessage = (
  error: unknown,
  message?: string,
): string => {
  const stringifiedError = NormalizeErrorLine.normalizeLine(String(error))
  if (message) {
    return `${message}: ${stringifiedError}`
  }
  return stringifiedError
}
