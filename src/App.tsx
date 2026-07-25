import { useState, type DragEvent } from 'react'
import './App.css'

// 폴더 선택: 메인 프로세스의 OS 폴더 창을 IPC로 호출 (window.api.selectFolder)
// Drag&Drop: 드롭된 파일의 로컬 실제 경로를 webUtils 기반 API로 추출 (window.api.getPathForFile)

function App() {
  const [selectedPath, setSelectedPath] = useState<string>('')
  const [droppedPaths, setDroppedPaths] = useState<string[]>([])
  const [isDragging, setIsDragging] = useState(false)

  // 실제 OS 폴더 선택 창을 연다.
  const handleSelectFolder = async () => {
    const path = await window.api.selectFolder()
    if (path) setSelectedPath(path)
  }

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
  }

  // 드롭된 파일/폴더에서 실제 경로만 추출해 state에 저장한다.
  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
    const paths = Array.from(e.dataTransfer.files).map((file) =>
      window.api.getPathForFile(file),
    )
    setDroppedPaths(paths)
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col items-center justify-center gap-6 px-6 py-10">
      <header className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-blue-400">LocalFile AI</h1>
        <p className="mt-2 text-sm text-gray-400">분석할 폴더를 선택하거나 파일을 끌어다 놓으세요</p>
      </header>

      {/* 폴더 선택 (실제 IPC) */}
      <section className="w-full rounded-2xl border border-gray-700 bg-white/5 p-8 text-center">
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

      {/* 드래그 앤 드롭 존 */}
      <section
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`w-full rounded-2xl border-2 border-dashed p-10 text-center transition-colors ${
          isDragging
            ? 'border-blue-400 bg-blue-500/10'
            : 'border-gray-600 bg-black/10'
        }`}
      >
        <p className="text-gray-300">
          {isDragging ? '여기에 놓으세요' : '파일이나 폴더를 이곳으로 끌어다 놓으세요'}
        </p>
      </section>

      {/* 인식된 경로 표시 */}
      <section className="w-full rounded-xl border border-gray-700 bg-black/20 p-5">
        <span className="text-xs font-medium uppercase tracking-wide text-gray-500">
          선택된 폴더
        </span>
        {selectedPath ? (
          <code className="mt-1 block break-all text-left text-sm text-green-400">
            {selectedPath}
          </code>
        ) : (
          <p className="mt-1 text-left text-sm text-gray-500">아직 선택된 폴더가 없습니다.</p>
        )}

        <span className="mt-4 block text-xs font-medium uppercase tracking-wide text-gray-500">
          드롭된 항목 ({droppedPaths.length})
        </span>
        {droppedPaths.length > 0 ? (
          <ul className="mt-1 space-y-1 text-left">
            {droppedPaths.map((p) => (
              <li key={p}>
                <code className="block break-all text-sm text-green-400">{p}</code>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-1 text-left text-sm text-gray-500">아직 드롭된 항목이 없습니다.</p>
        )}
      </section>
    </div>
  )
}

export default App
