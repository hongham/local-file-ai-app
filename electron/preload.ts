import { ipcRenderer, contextBridge, webUtils } from 'electron'

// --------- Expose some API to the Renderer process ---------
contextBridge.exposeInMainWorld('ipcRenderer', {
  on(...args: Parameters<typeof ipcRenderer.on>) {
    const [channel, listener] = args
    return ipcRenderer.on(channel, (event, ...args) => listener(event, ...args))
  },
  off(...args: Parameters<typeof ipcRenderer.off>) {
    const [channel, ...omit] = args
    return ipcRenderer.off(channel, ...omit)
  },
  send(...args: Parameters<typeof ipcRenderer.send>) {
    const [channel, ...omit] = args
    return ipcRenderer.send(channel, ...omit)
  },
  invoke(...args: Parameters<typeof ipcRenderer.invoke>) {
    const [channel, ...omit] = args
    return ipcRenderer.invoke(channel, ...omit)
  },

  // You can expose other APTs you need here.
  // ...
})

// --------- 앱 전용 API (폴더 선택 IPC + 드롭 파일 경로 추출) ---------
contextBridge.exposeInMainWorld('api', {
  // 메인 프로세스에 폴더 선택 창을 요청하고 경로를 받는다.
  selectFolder: (): Promise<string | null> =>
    ipcRenderer.invoke('dialog:openDirectory'),
  // 드롭된 File 객체에서 로컬 실제 경로를 추출한다. (Electron 30+ 권장 방식)
  getPathForFile: (file: File): string => webUtils.getPathForFile(file),
})
