/*
 * @Author: ShirahaYuki  shirhayuki2002@gmail.com
 * @Date: 2025-07-04 11:50:31
 * @LastEditors: ShirahaYuki  shirhayuki2002@gmail.com
 * @LastEditTime: 2025-07-10 18:49:15
 * @FilePath: /Daisy/src/main/ipcMain/index.ts
 * @Description:注册所有的ipcMain事件
 *
 * Copyright (c) 2025 by ShirahaYuki, All Rights Reserved.
 */

import { windowIpc } from './window'
import { type BrowserWindow } from 'electron'

/**
 * @description: 绑定所有ipcMain事件
 * @param {BrowserWindow} mainWindow 主窗口
 * @return {void}
 */
function initIpc(mainWindow: BrowserWindow): void {
  new windowIpc(mainWindow)
}

export { initIpc }
