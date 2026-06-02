import { useState } from 'react'
import type { ModuleConfig, ModuleId } from '../types/modules'
import {
  moveModule,
  toggleModuleVisibility,
  updateModuleTitle,
} from '../types/modules'

interface Props {
  modules: ModuleConfig[]
  activeSection: ModuleId
  onSectionChange: (id: ModuleId) => void
  onChange: (modules: ModuleConfig[]) => void
}

export function SectionModuleNav({
  modules,
  activeSection,
  onSectionChange,
  onChange,
}: Props) {
  const [editingId, setEditingId] = useState<ModuleId | null>(null)
  const [editTitle, setEditTitle] = useState('')

  const sorted = [...modules].sort((a, b) => a.order - b.order)

  const startEdit = (mod: ModuleConfig) => {
    setEditingId(mod.id)
    setEditTitle(mod.title)
  }

  const commitEdit = () => {
    if (editingId) {
      onChange(updateModuleTitle(modules, editingId, editTitle))
      setEditingId(null)
    }
  }

  return (
    <div className="module-nav-wrapper">
      <div className="module-nav-scroll">
        {sorted.map((mod) => {
          const isActive = activeSection === mod.id
          return (
            <div key={mod.id} className={`module-nav-item ${isActive ? 'active' : ''}`}>
              <div className="module-nav-controls">
                {isActive && (
                  <button
                    type="button"
                    className="module-move-btn"
                    onClick={() => onChange(moveModule(modules, mod.id, 'left'))}
                    title="左移"
                  >
                    ‹
                  </button>
                )}
                <button
                  type="button"
                  className={`module-toggle ${mod.visible ? 'on' : 'off'}`}
                  onClick={() => onChange(toggleModuleVisibility(modules, mod.id))}
                  title={mod.visible ? '点击隐藏' : '点击显示'}
                  aria-label={mod.visible ? '隐藏模块' : '显示模块'}
                />
                {isActive && (
                  <button
                    type="button"
                    className="module-move-btn"
                    onClick={() => onChange(moveModule(modules, mod.id, 'right'))}
                    title="右移"
                  >
                    ›
                  </button>
                )}
              </div>

              {editingId === mod.id ? (
                <input
                  className="module-title-input"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  onBlur={commitEdit}
                  onKeyDown={(e) => e.key === 'Enter' && commitEdit()}
                  autoFocus
                />
              ) : (
                <button
                  type="button"
                  className={`module-tab ${mod.visible ? '' : 'module-tab-hidden'}`}
                  onClick={() => onSectionChange(mod.id)}
                >
                  {mod.title}
                  {isActive && (
                    <span
                      className="module-edit-icon"
                      onClick={(e) => {
                        e.stopPropagation()
                        startEdit(mod)
                      }}
                      title="修改模块标题"
                    >
                      ✎
                    </span>
                  )}
                </button>
              )}
            </div>
          )
        })}
      </div>
      <p className="module-nav-tip">
        <span className="module-nav-tip-icon">💡</span>
        填写后会自动排版在简历上，不需要的信息可以不填或删除。
      </p>
    </div>
  )
}
