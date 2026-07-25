import { useState } from 'react'
import './App.css'

// 1주차: 폴더 선택 UI 마크업 + 더미 이벤트
// 실제 OS 네이티브 폴더 선택 창(Dialog)은 2주차 IPC 구현 시 연결 예정.
// 그때는 아래 handleSelectFolder 내부를
//   const path = await window.ipcRenderer.invoke('dialog:openDirectory')
// 형태로 교체하면 됩니다.

// 더미 이벤트가 반환하는 예시 경로 (실제 통신 대신 화면 확인용)
const DUMMY_PATHS = [
  'C:\\Users\\홍성도\\Documents\\강의자료',
  'C:\\Users\\홍성도\\Desktop\\과제',
  'C:\\Users\\홍성도\\Downloads\\발표자료',
]

function App() {
  const [selectedPath, setSelectedPath] = useState<string>('')

  // 더미 이벤트: 실제 폴더 창을 열지 않고 예시 경로를 state에 저장한다.
  const handleSelectFolder = () => {
    const next = DUMMY_PATHS[Math.floor(Math.random() * DUMMY_PATHS.length)]
    setSelectedPath(next)
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col items-center justify-center gap-8 px-6 py-10">
      <header className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-blue-400">LocalFile AI</h1>
        <p className="mt-2 text-sm text-gray-400">분석할 폴더를 선택하세요</p>
      </header>

      <section className="w-full rounded-2xl border border-dashed border-gray-600 bg-white/5 p-10 text-center">
        <p className="mb-6 text-gray-300">
          폴더를 선택하면 그 안의 문서를 분석 대상으로 불러옵니다.
        </p>
        <button
          onClick={handleSelectFolder}
          className="rounded-lg bg-blue-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-600"
        >
          📁 폴더 선택
        </button>
      </section>

      <section className="w-full rounded-xl border border-gray-700 bg-black/20 p-5">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wide text-gray-500">
            선택된 폴더
          </span>
          <span className="rounded-full bg-yellow-500/20 px-2 py-0.5 text-[11px] font-medium text-yellow-400">
            더미 데이터 · 1주차
          </span>
        </div>
        {selectedPath ? (
          <code className="block break-all text-left text-sm text-green-400">
            {selectedPath}
          </code>
        ) : (
          <p className="text-left text-sm text-gray-500">아직 선택된 폴더가 없습니다.</p>
        )}
      </section>
    </div>
  )
}

export default App
