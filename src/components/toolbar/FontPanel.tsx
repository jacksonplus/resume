import type { ResumeSettings } from '../../types/resume'
import { FONT_OPTIONS, FONT_SIZE_OPTIONS, LANGUAGE_OPTIONS } from '../../utils/resumeStyle'

interface Props {
  settings: ResumeSettings
  onChange: (patch: Partial<ResumeSettings>) => void
  onClose: () => void
}

export function FontPanel({ settings, onChange, onClose }: Props) {
  return (
    <div className="toolbar-modal-overlay" onClick={onClose}>
      <div className="toolbar-modal" onClick={(e) => e.stopPropagation()}>
        <div className="toolbar-modal-header">
          <h3>字体/语言设置</h3>
          <button type="button" className="toolbar-modal-close" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="toolbar-modal-body">
          <div className="toolbar-form-row">
            <label className="toolbar-form-field">
              <span className="toolbar-form-label">字体</span>
              <select
                value={settings.fontFamily}
                onChange={(e) => onChange({ fontFamily: e.target.value })}
              >
                {FONT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="toolbar-form-field">
              <span className="toolbar-form-label">文字大小</span>
              <select
                value={settings.fontSize}
                onChange={(e) => onChange({ fontSize: Number(e.target.value) })}
              >
                {FONT_SIZE_OPTIONS.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="toolbar-form-field">
            <span className="toolbar-form-label">语言</span>
            <select
              value={settings.language}
              onChange={(e) => onChange({ language: e.target.value })}
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </div>
  )
}
