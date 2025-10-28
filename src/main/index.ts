/*
 * @Author: ShirahaYuki  shirhayuki2002@gmail.com
 * @Date: 2025-07-03 23:07:54
 * @LastEditors: ShirahaYuki  shirhayuki2002@gmail.com
 * @LastEditTime: 2025-07-10 22:53:37
 * @FilePath: /Daisy/src/main/index.ts
 * @Description:创建窗口进程
 *
 * Copyright (c) 2025 by ShirahaYuki, All Rights Reserved.
 */
import { app, shell, BrowserWindow } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '@resources/icon.png?asset'
import { localServer } from './backend'
import { initIpc } from './ipcMain'
import { createTray } from './tary'
import log from 'electron-log/main'

log.initialize()

//导入前端地址
const MAIN_VITE_FRONTEND_ADDRESS = import.meta.env.MAIN_VITE_FRONTEND_ADDRESS

class MainWindow {
  public mainWindow = null as unknown as BrowserWindow
  public tray = null as unknown as Electron.CrossProcessExports.Tray

  constructor() {
    this.init()
  }
  /**
   * @description: 检查是否已经有实例在运行并初始化
   * @return {void}
   */
  init(): void {
    // 检查是否已经有实例在运行
    const gotTheLock = app.requestSingleInstanceLock()

    if (!gotTheLock) {
      // 如果有实例在运行，直接退出
      // 这是第一个实例，继续启动
      app.on('second-instance', (_) => {
        // 当第二个实例启动时，聚焦到已运行的窗口
        if (this.mainWindow) {
          this.mainWindow.show()
          this.mainWindow.focus()
        }
      })
      app.quit()
    } else {
      localServer.listen(MAIN_VITE_FRONTEND_ADDRESS, '127.0.0.1')

      app.whenReady().then(() => {
        electronApp.setAppUserModelId('whu.ShirahaYuki2002')
        app.on('browser-window-created', (_, window) => {
          optimizer.watchWindowShortcuts(window)
        })

        this.createWindow()
      })
      // 关闭所有窗口时关闭app
      app.on('window-all-closed', () => {
        if (process.platform !== 'darwin') {
          app.quit()
        }
      })
    }
  }
  /**
   * @description: 创建主窗口
   * @return {void}
   */
  createWindow(): void {
    // 创建主窗口
    this.mainWindow = new BrowserWindow({
      width: 1200,
      height: 800,
      minHeight: 600,
      minWidth: 800,
      // show: false,
      titleBarStyle: 'hidden',
      autoHideMenuBar: true,
      ...(process.platform === 'linux' ? { icon } : {}),
      webPreferences: {
        preload: join(__dirname, '../preload/index.js'),
        sandbox: false
        // webSecurity: false
      }
    })
    this.bindIpcMain()
    this.tray = createTray(this.mainWindow)
    // 准备好后，显示主窗口
    this.mainWindow.on('ready-to-show', () => {
      this.mainWindow?.show()
    })

    this.mainWindow.webContents.setWindowOpenHandler((details) => {
      shell.openExternal(details.url)
      return { action: 'deny' }
    })

    //加载前端页面
    if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
      this.mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
    } else {
      this.mainWindow.loadURL('http://localhost:' + MAIN_VITE_FRONTEND_ADDRESS!)
    }
  }
  /**
   * @description: 绑定主窗口ipcMain事件
   * @return {void}
   */
  bindIpcMain(): void {
    initIpc(this.mainWindow)
  }
}

new MainWindow()
