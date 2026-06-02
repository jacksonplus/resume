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

export function ModernTemplate({ data }: { data: ResumeData }) {
  const { personal, experiences, educations, skills, projects } = data

  return (
    <div className="resume-template modern">
      <aside className="modern-sidebar">
        <h1 className="resume-name">{personal.name || '您的姓名'}</h1>
        {personal.title && <p className="modern-role">{personal.title}</p>}

        <div className="modern-block">
          <h3>联系方式</h3>
          {personal.email && <p>{personal.email}</p>}
          {personal.phone && <p>{personal.phone}</p>}
          {personal.location && <p>{personal.location}</p>}
          {personal.website && <p>{personal.website}</p>}
          {personal.github && <p>{personal.github}</p>}
        </div>

        {skills.tags.length > 0 && (
          <div className="modern-block">
            <h3>技能</h3>
            <div className="modern-skill-tags">
              {skills.tags.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        )}

        {educations.length > 0 && (
          <div className="modern-block">
            <h3>教育</h3>
            {educations.map((edu) => (
              <div key={edu.id} className="modern-edu-item">
                <strong>{edu.school}</strong>
                <p>{[edu.degree, edu.major].filter(Boolean).join(' · ')}</p>
                <p className="resume-date">
                  {formatDateRange(edu.startDate, edu.endDate)}
                </p>
              </div>
            ))}
          </div>
        )}
      </aside>

      <main className="modern-main">
        {personal.summary && (
          <section className="resume-section">
            <h2 className="resume-section-title">关于我</h2>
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
                    {exp.position && (
                      <span className="resume-entry-sub"> · {exp.position}</span>
                    )}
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
                    {proj.role && (
                      <span className="resume-entry-sub"> · {proj.role}</span>
                    )}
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
      </main>
    </div>
  )
}
