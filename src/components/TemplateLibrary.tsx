import { useMemo, useState } from 'react'
import type { ResumeData, TemplateId } from '../types/resume'
import { mergeModules } from '../types/modules'
import { getTemplate, TEMPLATE_REGISTRY } from '../templates/registry'
import { ResumePreview } from './preview/ResumePreview'
import { TemplateThumb } from './TemplateThumb'

interface Props {
  data: ResumeData
  onUseTemplate: (templateId: TemplateId, themeColor: string) => void
}

export function TemplateLibrary({ data, onUseTemplate }: Props) {
  const [selectedId, setSelectedId] = useState<TemplateId>(data.template)
  const [themeColor, setThemeColor] = useState(
    data.settings.themeColor || getTemplate(data.template).meta.defaultTheme.primary,
  )

  const selected = getTemplate(selectedId)
  const previewData = useMemo(
    () => ({
      ...data,
      template: selectedId,
      modules: mergeModules(data.modules, selectedId),
      settings: { ...data.settings, themeColor },
    }),
    [data, selectedId, themeColor],
  )

  const handleSelect = (id: TemplateId) => {
    setSelectedId(id)
    const tpl = getTemplate(id)
    if (!tpl.meta.colorPresets.includes(themeColor)) {
      setThemeColor(tpl.meta.defaultTheme.primary)
    }
  }

  return (
    <div className="template-library">
      <div className="library-preview-area">
        <div className="library-preview-scroll">
          <ResumePreview data={previewData} />
        </div>
      </div>

      <aside className="library-sidebar">
        <div className="library-sidebar-inner">
          <h2 className="library-template-name">{selected.meta.name}</h2>
          {selected.meta.source && (
            <span className="library-source">参考来源：{selected.meta.source}</span>
          )}
          <p className="library-template-desc">{selected.meta.description}</p>

          <div className="library-option">
            <label className="library-option-label">选择颜色</label>
            <div className="color-presets">
              {selected.meta.colorPresets.map((color) => (
                <button
                  key={color}
                  type="button"
                  className={`color-swatch ${themeColor === color ? 'active' : ''}`}
                  style={{ background: color }}
                  onClick={() => setThemeColor(color)}
                  title={color}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            className="btn btn-use-template"
            onClick={() => onUseTemplate(selectedId, themeColor)}
          >
            使用此模板
          </button>

          <ul className="library-features">
            <li>13 个模块可自由显示/隐藏</li>
            <li>支持导出 PDF，方便投递</li>
            <li>实时预览，所见即所得</li>
            <li>一键切换模板与主题色</li>
          </ul>
        </div>

        <div className="library-template-list">
          <h3 className="library-list-title">模板库（{TEMPLATE_REGISTRY.length} 套）</h3>
          <div className="template-cards">
            {TEMPLATE_REGISTRY.map((tpl) => (
              <button
                key={tpl.meta.id}
                type="button"
                className={`template-card ${selectedId === tpl.meta.id ? 'active' : ''}`}
                onClick={() => handleSelect(tpl.meta.id)}
              >
                <TemplateThumb
                  src={tpl.meta.thumbnail}
                  alt={tpl.meta.name}
                  category={tpl.meta.category}
                />
                <div className="template-card-info">
                  <span className="template-card-badge">{tpl.meta.category}</span>
                  <span className="template-card-name">{tpl.meta.name}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </aside>
    </div>
  )
}
