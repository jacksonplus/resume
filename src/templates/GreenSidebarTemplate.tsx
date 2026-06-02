import type { CSSProperties } from 'react'
import type { ResumeData } from '../types/resume'
import { getVisibleModules } from '../types/modules'
import { DefaultAvatar } from './shared/renderModule'
import { hasModuleContent, renderModuleContent } from './shared/renderModule'

/** 热门经典分栏简历模板 - 绿色侧栏 */
export function GreenSidebarTemplate({ data }: { data: ResumeData }) {
  const themeColor = data.settings.themeColor
  const { personal } = data
  const visible = getVisibleModules(data.modules)
  const sidebarIds = ['personal', 'skills', 'hobbies', 'selfEvaluation']
  const mainIds = visible.map((m) => m.id).filter((id) => !sidebarIds.includes(id))

  return (
    <div
      className="tpl-green-sidebar"
      style={{ '--tpl-primary': themeColor } as CSSProperties}
    >
      <div className="gs-split">
        <aside className="gs-sidebar">
          {personal.showAvatar && (
            <div className="gs-avatar">
              {personal.avatar ? <img src={personal.avatar} alt="" /> : <DefaultAvatar />}
            </div>
          )}
          <h1 className="gs-name">{personal.name || '您的姓名'}</h1>
          {personal.title && <p className="gs-title">{personal.title}</p>}

          <div className="gs-contact">
            {personal.phone && <p>📞 {personal.phone}</p>}
            {personal.email && <p>✉ {personal.email}</p>}
            {personal.location && <p>📍 {personal.location}</p>}
          </div>

          {visible.some((m) => m.id === 'skills') && hasModuleContent(data, 'skills') && (
            <div className="gs-block">
              <h3>{visible.find((m) => m.id === 'skills')?.title}</h3>
              {renderModuleContent({ data, moduleId: 'skills' })}
            </div>
          )}
        </aside>

        <main className="gs-main">
          {mainIds.map((id) => {
            if (!hasModuleContent(data, id)) return null
            const mod = visible.find((m) => m.id === id)
            const content = renderModuleContent({ data, moduleId: id, title: mod?.title })
            if (!content) return null
            return (
              <section key={id} className="gs-section">
                <h2 className="gs-section-title">{mod?.title}</h2>
                <div className="gs-section-body">{content}</div>
              </section>
            )
          })}
        </main>
      </div>
    </div>
  )
}
