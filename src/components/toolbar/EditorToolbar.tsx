import { useEffect, useRef, useState } from 'react'
import type { ResumeData } from '../../types/resume'
import { getTemplateMeta } from '../../templates/registry'
import { SpacingPanel } from './SpacingPanel'
import { FontPanel } from './FontPanel'
import { ThemeColorPanel } from './ThemeColorPanel'
import type { SaveStatus } from '../../hooks/useResumeStorage'

type PanelId = 'spacing' | 'font' | 'theme' | null

interface Props {
  data: ResumeData
  saveStatus: SaveStatus
  lastSaved: string
  onSettingsChange: (patch: Partial<ResumeData['settings']>) => void
  onBackToLibrary: () => void
  onLoadSample: () => void
  onReset: () => void
  onExport: () => void
  exporting: boolean
}

export function EditorToolbar({
  data,
  saveStatus,
  lastSaved,
  onSettingsChange,
  onBackToLibrary,
  onLoadSample,
  onReset,
  onExport,
  exporting,
}: Props) {
  const [activePanel, setActivePanel] = useState<PanelId>(null)
  const navRef = useRef<HTMLDivElement>(null)
  const templateMeta = getTemplateMeta(data.template)

  useEffect(() => {
    if (!activePanel || activePanel === 'font') return

    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActivePanel(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [activePanel])

  const togglePanel = (id: PanelId) => {
    setActivePanel((prev) => (prev === id ? null : id))
  }

  const handleFontClose = () => setActivePanel(null)

  return (
    <>
      <header className="editor-toolbar">
        <div className="toolbar-left">
          <button type="button" className="toolbar-back" onClick={onBackToLibrary}>
            ←
          </button>
          <span className="toolbar-brand">Resume Maker</span>
          <div className="toolbar-divider" />
          <div className="toolbar-nav-wrap" ref={navRef}>
            <nav className="toolbar-nav">
              <div className="toolbar-nav-group">
                <button
                  type="button"
                  className={`toolbar-nav-item ${activePanel === 'spacing' ? 'active' : ''}`}
                  onClick={() => togglePanel('spacing')}
                >
                  间距
                </button>
                {activePanel === 'spacing' && (
                  <SpacingPanel settings={data.settings} onChange={onSettingsChange} />
                )}
              </div>
              <div className="toolbar-nav-group">
                <button
                  type="button"
                  className={`toolbar-nav-item ${activePanel === 'font' ? 'active' : ''}`}
                  onClick={() => togglePanel('font')}
                >
                  字体
                </button>
              </div>
              <div className="toolbar-nav-group">
                <button
                  type="button"
                  className={`toolbar-nav-item ${activePanel === 'theme' ? 'active' : ''}`}
                  onClick={() => togglePanel('theme')}
                >
                  主题色
                </button>
                {activePanel === 'theme' && (
                  <ThemeColorPanel
                    themeColor={data.settings.themeColor}
                    onChange={(color) => onSettingsChange({ themeColor: color })}
                  />
                )}
              </div>
              <button type="button" className="toolbar-nav-item" onClick={onBackToLibrary}>
                换模板
              </button>
            </nav>
          </div>
          <span className="toolbar-template-name">{templateMeta.name}</span>
        </div>
        <div className="toolbar-right">
          <span className={`toolbar-save-status toolbar-save-status--${saveStatus}`}>
            {saveStatus === 'saving' && '保存中...'}
            {saveStatus === 'saved' && `已保存${lastSaved ? ' ' + lastSaved : ''}`}
            {saveStatus === 'error' && '保存失败'}
          </span>
          <button type="button" className="toolbar-action" onClick={onLoadSample}>
            加载示例
          </button>
          <button type="button" className="toolbar-action" onClick={onReset}>
            清空
          </button>
          <button
            type="button"
            className="toolbar-action toolbar-action-primary"
            onClick={onExport}
            disabled={exporting}
          >
            {exporting ? '导出中...' : '下载'}
          </button>
        </div>
      </header>

      {activePanel === 'font' && (
        <FontPanel
          settings={data.settings}
          onChange={onSettingsChange}
          onClose={handleFontClose}
        />
      )}
    </>
  )
}
