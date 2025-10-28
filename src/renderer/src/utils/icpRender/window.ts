/*
 * @Author: ShirahaYuki  shirhayuki2002@gmail.com
 * @Date: 2025-09-16 19:04:24
 * @LastEditors: ShirahaYuki  shirhayuki2002@gmail.com
 * @LastEditTime: 2025-09-16 19:13:38
 * @FilePath: /template/src/renderer/src/utils/icpRender/window.ts
 * @Description: 与窗口事件相关的函数
 * 
 * Copyright (c) 2025 by ShirahaYuki, All Rights Reserved. 
 */

import { IpcRenderRegister } from './icpRender'
export function closeWindow() {
  IpcRenderRegister.send('close-window')
}
export function minimizeWindow() {
  IpcRenderRegister.send('minimize-window')
}
export function maximizeWindow() {
  IpcRenderRegister.send('maximize-window')
}
export function hideWindow() {
  IpcRenderRegister.send('hide-window')
}
export function openUrl(url: string) {
  IpcRenderRegister.send('open-url', url)
}
