import type { ResumeData } from '../../types/resume'

function formatDateRange(start: string, end: string, current?: boolean) {
  if (!start && !end) return ''
  const endLabel = current ? '至今' : end
  return [start, endLabel].filter(Boolean).join(' - ')
}

function BulletList({ text }: { text: string }) {
  const lines = text.split('\n').filter((line) => line.trim())
  if (lines.length === 0) return null
  if (lines.length === 1) return <p className="resume-text">{lines[0]}</p>
  return (
    <ul className="resume-list">
      {lines.map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  )
}

export function ClassicTemplate({ data }: { data: ResumeData }) {
  const { personal, experiences, educations, skills, projects } = data
  const contact = [personal.email, personal.phone, personal.location].filter(Boolean)

  return (
    <div className="resume-template classic">
      <header className="resume-header">
        <h1 className="resume-name">{personal.name || '您的姓名'}</h1>
        {personal.title && <p className="resume-title">{personal.title}</p>}
        {contact.length > 0 && (
          <p className="resume-contact">{contact.join(' · ')}</p>
        )}
        {(personal.website || personal.github) && (
          <p className="resume-links">
            {[personal.website, personal.github].filter(Boolean).join(' · ')}
          </p>
        )}
      </header>

      {personal.summary && (
        <section className="resume-section">
          <h2 className="resume-section-title">个人简介</h2>
          <p className="resume-text">{personal.summary}</p>
        </section>
      )}

      {experiences.length > 0 && (
        <section className="resume-section">
          <h2 className="resume-section-title">工作经历</h2>
          {experiences.map((exp) => (
            <div key={exp.id} className="resume-entry">
              <div className="resume-entry-header">
                <div>
                  <strong>{exp.company || '公司名称'}</strong>
                  {exp.position && <span className="resume-entry-sub"> · {exp.position}</span>}
                </div>
                <span className="resume-date">
                  {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                </span>
              </div>
              <BulletList text={exp.description} />
            </div>
          ))}
        </section>
      )}

      {projects.length > 0 && (
        <section className="resume-section">
          <h2 className="resume-section-title">项目经历</h2>
          {projects.map((proj) => (
            <div key={proj.id} className="resume-entry">
              <div className="resume-entry-header">
                <div>
                  <strong>{proj.name || '项目名称'}</strong>
                  {proj.role && <span className="resume-entry-sub"> · {proj.role}</span>}
                </div>
                <span className="resume-date">
                  {formatDateRange(proj.startDate, proj.endDate)}
                </span>
              </div>
              {proj.technologies && (
                <p className="resume-tech">技术栈：{proj.technologies}</p>
              )}
              <BulletList text={proj.description} />
            </div>
          ))}
        </section>
      )}

      {educations.length > 0 && (
        <section className="resume-section">
          <h2 className="resume-section-title">教育背景</h2>
          {educations.map((edu) => (
            <div key={edu.id} className="resume-entry">
              <div className="resume-entry-header">
                <div>
                  <strong>{edu.school || '学校名称'}</strong>
                  {(edu.degree || edu.major) && (
                    <span className="resume-entry-sub">
                      {' '}
                      · {[edu.degree, edu.major].filter(Boolean).join(' · ')}
                    </span>
                  )}
                </div>
                <span className="resume-date">
                  {formatDateRange(edu.startDate, edu.endDate)}
                </span>
              </div>
              {edu.description && <p className="resume-text">{edu.description}</p>}
            </div>
          ))}
        </section>
      )}

      {skills.tags.length > 0 && (
        <section className="resume-section">
          <h2 className="resume-section-title">专业技能</h2>
          <p className="resume-skills">{skills.tags.join(' · ')}</p>
        </section>
      )}
    </div>
  )
}
