import type { CSSProperties } from 'react'
import type { ResumeData } from '../types/resume'
import { getVisibleModules } from '../types/modules'
import { DefaultAvatar } from './shared/renderModule'
import { hasModuleContent, renderModuleContent } from './shared/renderModule'

/** 黑色极简线条简历模板 */
export function BlackMinimalTemplate({ data }: { data: ResumeData }) {
  const themeColor = data.settings.themeColor
  const { personal } = data
  const visible = getVisibleModules(data.modules)
  const contact = [personal.phone, personal.email, personal.location].filter(Boolean)

  return (
    <div
      className="tpl-black-minimal"
      style={{ '--tpl-primary': themeColor } as CSSProperties}
    >
      <header className="bm-header">
        <div className="bm-header-main">
          <h1 className="bm-name">{personal.name || '您的姓名'}</h1>
          {personal.title && <p className="bm-title">{personal.title}</p>}
          {contact.length > 0 && <p className="bm-contact">{contact.join('  |  ')}</p>}
        </div>
        {personal.showAvatar && (
          <div className="bm-avatar">
            {personal.avatar ? <img src={personal.avatar} alt="" /> : <DefaultAvatar />}
          </div>
        )}
      </header>

      {visible.map((mod) => {
        if (mod.id === 'personal') return null
        if (!hasModuleContent(data, mod.id)) return null
        const content = renderModuleContent({ data, moduleId: mod.id, title: mod.title })
        if (!content) return null

        return (
          <section key={mod.id} className="bm-section">
            <h2 className="bm-section-title">{mod.title}</h2>
            <div className="bm-section-body">{content}</div>
          </section>
        )
      })}
    </div>
  )
}
