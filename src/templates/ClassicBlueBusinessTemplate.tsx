import type { CSSProperties } from 'react'
import type { ResumeData } from '../types/resume'
import { getVisibleModules } from '../types/modules'
import { DefaultAvatar } from './shared/renderModule'
import { hasModuleContent, renderModuleContent } from './shared/renderModule'

/** 经典蓝色商务简历模板 */
export function ClassicBlueBusinessTemplate({ data }: { data: ResumeData }) {
  const themeColor = data.settings.themeColor
  const { personal } = data
  const visible = getVisibleModules(data.modules)

  return (
    <div
      className="tpl-classic-blue"
      style={
        {
          '--tpl-primary': themeColor,
          '--tpl-primary-light': `${themeColor}15`,
        } as CSSProperties
      }
    >
      <header className="cb-header">
        <div className="cb-header-inner">
          {personal.showAvatar && (
            <div className="cb-avatar">
              {personal.avatar ? <img src={personal.avatar} alt="" /> : <DefaultAvatar />}
            </div>
          )}
          <div>
            <h1 className="cb-name">{personal.name || '您的姓名'}</h1>
            {personal.title && <p className="cb-title">{personal.title}</p>}
            <div className="cb-meta">
              {[personal.gender, personal.age, personal.hometown, personal.workYears]
                .filter(Boolean)
                .join('  |  ')}
            </div>
            <div className="cb-contact">
              {[personal.phone, personal.email].filter(Boolean).join('  |  ')}
            </div>
          </div>
        </div>
      </header>

      {visible.map((mod) => {
        if (mod.id === 'personal') return null
        if (!hasModuleContent(data, mod.id)) return null
        const content = renderModuleContent({ data, moduleId: mod.id, title: mod.title })
        if (!content) return null

        return (
          <section key={mod.id} className="cb-section">
            <div className="cb-section-head">
              <span className="cb-section-label">{mod.title}</span>
            </div>
            <div className="cb-section-body">{content}</div>
          </section>
        )
      })}
    </div>
  )
}
