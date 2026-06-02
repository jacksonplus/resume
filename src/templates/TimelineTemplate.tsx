import type { CSSProperties } from 'react'
import type { ResumeData } from '../types/resume'
import { getVisibleModules } from '../types/modules'
import { hasModuleContent, renderModuleContent } from './shared/renderModule'

/** 时间轴个人简历模板 */
export function TimelineTemplate({ data }: { data: ResumeData }) {
  const themeColor = data.settings.themeColor
  const { personal } = data
  const visible = getVisibleModules(data.modules)
  const timelineModules = ['education', 'experience', 'internship', 'projects', 'campus'] as const

  return (
    <div
      className="tpl-timeline"
      style={{ '--tpl-primary': themeColor } as CSSProperties}
    >
      <header className="tl-header">
        <h1 className="tl-name">{personal.name || '您的姓名'}</h1>
        {personal.title && <p className="tl-title">{personal.title}</p>}
        <p className="tl-contact">
          {[personal.phone, personal.email, personal.location].filter(Boolean).join(' · ')}
        </p>
      </header>

      {visible.map((mod) => {
        if (mod.id === 'personal') return null
        if (!hasModuleContent(data, mod.id)) return null
        const content = renderModuleContent({ data, moduleId: mod.id, title: mod.title })
        if (!content) return null

        const isTimeline = timelineModules.includes(mod.id as typeof timelineModules[number])

        return (
          <section key={mod.id} className={`tl-section ${isTimeline ? 'tl-timeline' : ''}`}>
            <h2 className="tl-section-title">{mod.title}</h2>
            <div className={`tl-section-body ${isTimeline ? 'tl-timeline-body' : ''}`}>
              {content}
            </div>
          </section>
        )
      })}
    </div>
  )
}
