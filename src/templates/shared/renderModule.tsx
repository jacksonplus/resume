import type { ReactNode } from 'react'
import type { ResumeData } from '../../types/resume'
import type { ModuleId } from '../../types/modules'
import { getModuleTitle } from '../../types/modules'
import {
  BulletList,
  DetailBlock,
  EntryHeader,
  formatDateRange,
  InfoRow,
} from '../components/SectionHeader'

export function DefaultAvatar() {
  return (
    <svg viewBox="0 0 80 100" className="pg-avatar-svg" aria-hidden="true">
      <rect width="80" height="100" fill="#e8edf3" />
      <circle cx="40" cy="32" r="16" fill="#94a3b8" />
      <ellipse cx="40" cy="78" rx="24" ry="20" fill="#94a3b8" />
    </svg>
  )
}

export function SkillBars({ data }: { data: ResumeData['skills'] }) {
  if (data.bars.length === 0) return null
  return (
    <div className="pg-skill-bars">
      {data.bars.map((bar) => (
        <div key={bar.id} className="pg-skill-bar-item">
          <div className="pg-skill-bar-header">
            <span>{bar.name}</span>
            {bar.label && <span className="pg-skill-label">{bar.label}</span>}
          </div>
          <div className="pg-skill-bar-track">
            <div
              className="pg-skill-bar-fill"
              style={{ width: `${Math.min(100, Math.max(0, bar.level))}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export function SkillsText({ description }: { description: string }) {
  if (!description) return null
  return (
    <div className="pg-skills-text">
      {description.split('\n').map((line) =>
        line.trim() ? (
          <p key={line} className="pg-text">
            {line}
          </p>
        ) : null,
      )}
    </div>
  )
}

interface RenderCtx {
  data: ResumeData
  moduleId: ModuleId
  title?: string
}

export function renderModuleContent({ data, moduleId }: RenderCtx): ReactNode {
  const { personal, jobIntention, examInfo, educations, experiences, internships, campusActivities, skills, honors, hobbies, custom, projects } = data

  switch (moduleId) {
    case 'personal':
      return (
        <>
          <InfoRow label="姓名" value={personal.name} />
          <InfoRow label="性别" value={personal.gender} />
          <InfoRow label="年龄" value={personal.age} />
          <InfoRow label="籍贯" value={personal.hometown} />
          <InfoRow label="工作年限" value={personal.workYears} />
          <InfoRow label="邮箱" value={personal.email} />
          <InfoRow label="电话" value={personal.phone} />
        </>
      )

    case 'jobIntention':
      if (!jobIntention.position && !jobIntention.city && !jobIntention.expectedSalary && !jobIntention.availableDate) return null
      return (
        <div className="pg-intention-row">
          {jobIntention.position && <span><strong>职位：</strong>{jobIntention.position}</span>}
          {jobIntention.city && <span><strong>城市：</strong>{jobIntention.city}</span>}
          {jobIntention.expectedSalary && <span><strong>期望薪资：</strong>{jobIntention.expectedSalary}</span>}
          {jobIntention.availableDate && <span><strong>到岗时间：</strong>{jobIntention.availableDate}</span>}
        </div>
      )

    case 'examInfo':
      if (!examInfo.school && !examInfo.major && examInfo.courses.length === 0) return null
      return (
        <>
          <div className="pg-intention-row">
            {examInfo.school && <span><strong>报考院校：</strong>{examInfo.school}</span>}
            {examInfo.major && <span><strong>报考专业：</strong>{examInfo.major}</span>}
          </div>
          {examInfo.courses.length > 0 && (
            <div className="pg-exam-courses">
              {examInfo.courses.map((c) => (
                <span key={c.id}>{c.name}{c.score && `：${c.score}`}</span>
              ))}
            </div>
          )}
        </>
      )

    case 'experience':
      if (experiences.length === 0) return null
      return experiences.map((exp) => (
        <div key={exp.id} className="pg-entry">
          <EntryHeader
            left={formatDateRange(exp.startDate, exp.endDate, exp.current)}
            center={exp.company}
            right={exp.position}
          />
          <BulletList text={exp.description} />
        </div>
      ))

    case 'education':
      if (educations.length === 0) return null
      return educations.map((edu) => (
        <div key={edu.id} className="pg-entry">
          <EntryHeader
            left={formatDateRange(edu.startDate, edu.endDate)}
            center={edu.school}
            right={[edu.major, edu.degree].filter(Boolean).join(' · ')}
          />
          <DetailBlock label="专业成绩" content={edu.grades} />
          <DetailBlock label="主修课程" content={edu.courses} />
          {edu.description && <p className="pg-text">{edu.description}</p>}
        </div>
      ))

    case 'projects':
      if (projects.length === 0) return null
      return projects.map((proj) => (
        <div key={proj.id} className="pg-entry">
          <EntryHeader
            left={formatDateRange(proj.startDate, proj.endDate)}
            center={proj.name}
            right={proj.role}
          />
          {proj.technologies && <p className="pg-text">技术栈：{proj.technologies}</p>}
          <BulletList text={proj.description} />
        </div>
      ))

    case 'internship':
      if (internships.length === 0) return null
      return internships.map((exp) => (
        <div key={exp.id} className="pg-entry">
          <EntryHeader
            left={formatDateRange(exp.startDate, exp.endDate, exp.current)}
            center={exp.company}
            right={exp.position}
          />
          <BulletList text={exp.description} />
        </div>
      ))

    case 'campus':
      if (campusActivities.length === 0) return null
      return campusActivities.map((act) => (
        <div key={act.id} className="pg-entry">
          <EntryHeader
            left={formatDateRange(act.startDate, act.endDate, act.current)}
            center={act.name}
            right={act.role}
          />
          <BulletList text={act.description} />
        </div>
      ))

    case 'skills':
      if (!skills.description && skills.bars.length === 0 && skills.tags.length === 0) return null
      return (
        <>
          <SkillsText description={skills.description} />
          <SkillBars data={skills} />
          {skills.tags.length > 0 && !skills.description && (
            <p className="pg-text">{skills.tags.join(' · ')}</p>
          )}
        </>
      )

    case 'honors':
      if (honors.length === 0) return null
      return (
        <ul className="pg-list">
          {honors.map((honor) => (
            <li key={honor.id}>{honor.content}</li>
          ))}
        </ul>
      )

    case 'selfEvaluation':
      if (!personal.summary) return null
      return <p className="pg-text pg-self-eval">{personal.summary}</p>

    case 'hobbies':
      if (!hobbies.description && hobbies.tags.length === 0) return null
      return (
        <>
          {hobbies.description && <p className="pg-text">{hobbies.description}</p>}
          {hobbies.tags.length > 0 && (
            <div className="pg-hobby-tags">
              {hobbies.tags.map((tag) => (
                <span key={tag} className="pg-hobby-tag">{tag}</span>
              ))}
            </div>
          )}
        </>
      )

    case 'custom':
      if (!custom.content) return null
      return <p className="pg-text pg-self-eval">{custom.content}</p>

    default:
      return null
  }
}

export function hasModuleContent(data: ResumeData, moduleId: ModuleId): boolean {
  return renderModuleContent({ data, moduleId }) !== null
}

export function getSectionTitle(data: ResumeData, moduleId: ModuleId): string {
  if (moduleId === 'custom') return data.custom.title || getModuleTitle(data.modules, moduleId)
  return getModuleTitle(data.modules, moduleId)
}
