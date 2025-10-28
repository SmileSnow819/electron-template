/*
 * @Author: ShirahaYuki  shirhayuki2002@gmail.com
 * @Date: 2025-07-06 17:57:05
 * @LastEditors: ShirahaYuki  shirhayuki2002@gmail.com
 * @LastEditTime: 2025-09-16 19:14:33
 * @FilePath: /template/src/renderer/src/utils/icpRender/icpRender.ts
 * @Description:定义icpRender装饰器和基类
 *
 * Copyright (c) 2025 by ShirahaYuki, All Rights Reserved.
 */
import log from 'electron-log/renderer'
import { IpcResponse, OnChannel, InvokeChannel } from './type'

//ipcRendererOn自动装饰器
export function ipcRenderOn(channel: string, errorHandler?: (error: Error) => any) {
  return (_target: any, propertyKey: string, descriptor: PropertyDescriptor) => {
    // 确保是实例方法
    if (typeof descriptor.value !== 'function') {
      throw new Error(`@ipcMainOn 只能用于方法，属性 ${propertyKey} 不是方法`)
    }
    const originalMethod = descriptor.value
    descriptor.value = function (this: any, ..._args: any[]) {
      // 明确指定 this 类型
      const actualListener = async (event: any, ...ipcArgs: any[]) => {
        try {
          return await originalMethod.apply(this, [event, ...ipcArgs])
        } catch (error: any) {
          log.error(`IpcRender on channel ${channel}fail.`, error)
          if (errorHandler) {
            return errorHandler(error)
          }
          return {
            success: false,
            error: error instanceof Error ? error.message : 'Unknown error'
          }
        }
      }
      window.electron.ipcRenderer.on(channel, actualListener)
      this.__ipcMainListeners[channel] = actualListener
    }
    descriptor.value.channel = channel
    return descriptor
  }
}

/**
 * @description: 自动注册所有的IpcMain的基类
 */
export class IpcRenderRegister {
  private __ipcMainListeners: {
    [key: string]: ((event: any, ...args: any[]) => Promise<any>) | undefined
  } = {}
  constructor() {
    //构造时自动绑定所有ipcRender事件
    this.init()
  }
  /**
   * @description: 给主进程发送事件并获得响应
   * @param {string} channel 事件id
   * @param {array} args 参数
   * @return {*} 成功或失败的响应
   */
  static async invoke<T>(channel: InvokeChannel, ...args: any[]): Promise<IpcResponse<T>> {
    try {
      //这里其实不一定成功，但是直接返回的效果其实也一样，关键是抓住其他的错误
      const res = await window.electron.ipcRenderer.invoke(channel, ...args)
      // if (res.status === FAIL) tipStore.tip = res.data
      return res
    } catch (error: any) {
      log.error(`IpcRender Invoke channel ${channel}fail.`, error)
      // tipStore.tip = error.message
      return {
        status: 1,
        data: error.message
      }
    }
  }
  /**
   * @description: 给主进程发送消息
   * @param {string} channel 事件id
   * @param {array} args 参数
   * @return {void}
   */
  static send(channel: OnChannel, ...args: any[]): void {
    window.electron.ipcRenderer.send(channel, ...args)
  }
  //绑定所有事件
  init() {
    const prototype = Object.getPrototypeOf(this)
    //挨个注册所有的装饰器方法
    for (const key of Object.getOwnPropertyNames(prototype)) {
      // 检查属性是否是函数，并且不是 'constructor' 或 'init' 本身
      if (typeof prototype[key] === 'function' && key !== 'constructor' && key !== 'init') {
        const channel = prototype[key].channel
        if (channel) {
          ;(this as any)[key]()
        }
      }
    }
  }
  //解除所有事件
  dispose() {
    const prototype = Object.getPrototypeOf(this)
    //挨个删除所有监听器
    for (const key of Object.getOwnPropertyNames(prototype)) {
      if (typeof prototype[key] === 'function' && prototype[key].channel) {
        const channel = prototype[key].channel
        const actualListener = this.__ipcMainListeners[channel]
        if (actualListener) {
          window.electron.ipcRenderer.removeListener(channel, actualListener)
        }
      }
    }
    this.__ipcMainListeners = {}
  }
}
