import type { CSSProperties } from 'react'
import type { ResumeData } from '../types/resume'
import { getVisibleModules } from '../types/modules'
import { DefaultAvatar } from './shared/renderModule'
import { hasModuleContent, renderModuleContent } from './shared/renderModule'

/** 时尚前卫的通用简历模板 - 灰色侧栏 + 红色强调 */
export function FashionModernTemplate({ data }: { data: ResumeData }) {
  const themeColor = data.settings.themeColor
  const { personal, jobIntention } = data
  const visible = getVisibleModules(data.modules)
  const sidebarIds = ['personal', 'selfEvaluation', 'skills', 'hobbies']
  const mainIds = visible.map((m) => m.id).filter((id) => !sidebarIds.includes(id))

  return (
    <div
      className="tpl-fashion-modern"
      style={{ '--tpl-primary': themeColor } as CSSProperties}
    >
      <div className="fm-split">
        <aside className="fm-sidebar">
          {personal.showAvatar && (
            <div className="fm-avatar">
              {personal.avatar ? <img src={personal.avatar} alt="" /> : <DefaultAvatar />}
            </div>
          )}
          <h1 className="fm-name">{personal.name || '您的姓名'}</h1>

          {visible.some((m) => m.id === 'jobIntention') && (
            <div className="fm-job-grid">
              {jobIntention.position && <div><small>求职岗位</small><p>{jobIntention.position}</p></div>}
              {jobIntention.city && <div><small>意向城市</small><p>{jobIntention.city}</p></div>}
              {jobIntention.expectedSalary && <div><small>期望薪资</small><p>{jobIntention.expectedSalary}</p></div>}
              {jobIntention.availableDate && <div><small>入职时间</small><p>{jobIntention.availableDate}</p></div>}
            </div>
          )}

          <div className="fm-info">
            {personal.age && <p>年龄：{personal.age}</p>}
            {personal.gender && <p>性别：{personal.gender}</p>}
            {personal.hometown && <p>籍贯：{personal.hometown}</p>}
            {personal.workYears && <p>经验：{personal.workYears}</p>}
            {personal.phone && <p>电话：{personal.phone}</p>}
            {personal.email && <p>邮箱：{personal.email}</p>}
          </div>

          {visible.some((m) => m.id === 'selfEvaluation') && personal.summary && (
            <div className="fm-block">
              <h3>{visible.find((m) => m.id === 'selfEvaluation')?.title}</h3>
              <p>{personal.summary}</p>
            </div>
          )}
        </aside>

        <main className="fm-main">
          {mainIds.map((id) => {
            if (!hasModuleContent(data, id)) return null
            const mod = visible.find((m) => m.id === id)
            const content = renderModuleContent({ data, moduleId: id, title: mod?.title })
            if (!content) return null
            return (
              <section key={id} className="fm-section">
                <div className="fm-section-head">{mod?.title}</div>
                <div className="fm-section-body">{content}</div>
              </section>
            )
          })}
        </main>
      </div>
    </div>
  )
}
