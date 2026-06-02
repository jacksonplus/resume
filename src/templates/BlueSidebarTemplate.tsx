import type { CSSProperties } from 'react'
import type { ResumeData } from '../types/resume'
import { getVisibleModules } from '../types/modules'
import { DefaultAvatar } from './shared/renderModule'
import { hasModuleContent, renderModuleContent } from './shared/renderModule'

/** 人气蓝色左右结构模板 */
export function BlueSidebarTemplate({ data }: { data: ResumeData }) {
  const themeColor = data.settings.themeColor
  const { personal, jobIntention, hobbies } = data
  const visible = getVisibleModules(data.modules)
  const mainIds = visible
    .map((m) => m.id)
    .filter((id) => !['personal', 'skills', 'hobbies', 'selfEvaluation'].includes(id))

  return (
    <div
      className="tpl-blue-sidebar"
      style={{ '--tpl-primary': themeColor } as CSSProperties}
    >
      <div className="tpl-split">
        <aside className="tpl-sidebar bs-sidebar">
          <div className="bs-profile">
            {personal.showAvatar && (
              <div className="bs-avatar">
                {personal.avatar ? <img src={personal.avatar} alt="" /> : <DefaultAvatar />}
              </div>
            )}
            <h1 className="bs-name">{personal.name || '您的姓名'}</h1>
            {jobIntention.position && <p className="bs-role">{jobIntention.position}</p>}
          </div>

          <div className="bs-info-list">
            {personal.age && <p><span className="bs-icon">◎</span>{personal.age}</p>}
            {personal.gender && <p><span className="bs-icon">◎</span>{personal.gender}</p>}
            {personal.workYears && <p><span className="bs-icon">◎</span>{personal.workYears}</p>}
            {personal.phone && <p><span className="bs-icon">☎</span>{personal.phone}</p>}
            {personal.email && <p><span className="bs-icon">✉</span>{personal.email}</p>}
            {personal.location && <p><span className="bs-icon">⌂</span>{personal.location}</p>}
          </div>

          {visible.some((m) => m.id === 'skills') && hasModuleContent(data, 'skills') && (
            <div className="bs-sidebar-block">
              <h3>{visible.find((m) => m.id === 'skills')?.title}</h3>
              {renderModuleContent({ data, moduleId: 'skills' })}
            </div>
          )}

          {visible.some((m) => m.id === 'hobbies') && hobbies.tags.length > 0 && (
            <div className="bs-sidebar-block">
              <h3>{visible.find((m) => m.id === 'hobbies')?.title}</h3>
              <div className="pg-hobby-tags">
                {hobbies.tags.map((tag) => (
                  <span key={tag} className="pg-hobby-tag">{tag}</span>
                ))}
              </div>
            </div>
          )}

          {visible.some((m) => m.id === 'selfEvaluation') && personal.summary && (
            <div className="bs-sidebar-block">
              <h3>{visible.find((m) => m.id === 'selfEvaluation')?.title}</h3>
              <p className="bs-sidebar-text">{personal.summary}</p>
            </div>
          )}
        </aside>

        <main className="tpl-main bs-main">
          {mainIds.map((id) => {
            if (!hasModuleContent(data, id)) return null
            const mod = visible.find((m) => m.id === id)
            const content = renderModuleContent({ data, moduleId: id, title: mod?.title })
            if (!content) return null
            return (
              <section key={id} className="pg-section">
                <div className="bs-section-header">
                  <span className="bs-section-icon">●</span>
                  <span className="bs-section-title">{mod?.title}</span>
                  <span className="bs-section-line" />
                </div>
                <div className="pg-section-body">{content}</div>
              </section>
            )
          })}
        </main>
      </div>
    </div>
  )
}
