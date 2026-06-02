import { useRef, useState } from 'react'
import { EditorPanel } from './components/EditorPanel'
import { ResumePreview } from './components/preview/ResumePreview'
import { TemplateLibrary } from './components/TemplateLibrary'
import { EditorToolbar } from './components/toolbar/EditorToolbar'
import { useResumeStorage } from './hooks/useResumeStorage'
import { createSampleData } from './data/sampleData'
import { mergeModules } from './types/modules'
import type { SectionId, TemplateId } from './types/resume'
import { exportToPdf } from './utils/exportPdf'

type View = 'library' | 'editor'

function App() {
  const { data, setData, reset, saveStatus, lastSaved } = useResumeStorage()
  const [view, setView] = useState<View>('library')
  const [activeSection, setActiveSection] = useState<SectionId>('personal')
  const [exporting, setExporting] = useState(false)
  const previewRef = useRef<HTMLDivElement>(null)

  const handleUseTemplate = (templateId: TemplateId, themeColor: string) => {
    setData({
      ...data,
      template: templateId,
      settings: { ...data.settings, themeColor },
      modules: mergeModules(data.modules, templateId),
    })
    setActiveSection('personal')
    setView('editor')
  }

  const handleSettingsChange = (patch: Partial<typeof data.settings>) => {
    setData({ ...data, settings: { ...data.settings, ...patch } })
  }

  const handleExport = async () => {
    if (!previewRef.current) return
    setExporting(true)
    try {
      const name = data.personal.name || 'resume'
      await exportToPdf(previewRef.current, `${name}-简历.pdf`)
    } finally {
      setExporting(false)
    }
  }

  const loadSample = () => {
    const sample = createSampleData(data.template)
    setData({ ...sample, settings: { ...data.settings, themeColor: data.settings.themeColor } })
    setActiveSection('personal')
  }

  const handleReset = () => {
    if (window.confirm('确定要清空所有内容吗？此操作不可撤销。')) {
      reset()
    }
  }

  return (
    <div className="app">
      {view === 'library' ? (
        <>
          <header className="app-header">
            <div className="header-brand">
              <span className="brand-icon">📄</span>
              <div>
                <h1>Resume Maker</h1>
                <p>在线简历制作 · 模板库 · 一键导出 PDF</p>
              </div>
            </div>
            <div className="header-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setView('editor')}
              >
                进入编辑器
              </button>
            </div>
          </header>
          <TemplateLibrary data={data} onUseTemplate={handleUseTemplate} />
        </>
      ) : (
        <>
          <EditorToolbar
            data={data}
            saveStatus={saveStatus}
            lastSaved={lastSaved}
            onSettingsChange={handleSettingsChange}
            onBackToLibrary={() => setView('library')}
            onLoadSample={loadSample}
            onReset={handleReset}
            onExport={handleExport}
            exporting={exporting}
          />

          <main className="editor-workspace">
            <div className="editor-top">
              <div className="preview-panel">
                <div className="preview-scroll">
                  <ResumePreview ref={previewRef} data={data} />
                </div>
              </div>
            </div>

            <div className="editor-bottom">
              <EditorPanel
                data={data}
                activeSection={activeSection}
                onSectionChange={setActiveSection}
                onChange={setData}
              />
            </div>
          </main>
        </>
      )}
    </div>
  )
}

export default App
