import { WindowInvokeChannel, WindowOnChannel } from './window'

type success = 0
type fail = 1
export const SUCCESS = 0
export const FAIL = 1

//成功的响应
export interface InvokeResponse<T> {
  status: success
  data: T
}
//失败的响应
export interface ErrorResponse {
  status: fail
  data: string
}
//IpcInvoke响应
export type IpcResponse<T> = InvokeResponse<T> | ErrorResponse

export type InvokeChannel = WindowInvokeChannel

export type OnChannel = WindowOnChannel
