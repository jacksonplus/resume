import { useState } from 'react'
import type { ResumeData, SectionId } from '../types/resume'
import { SectionModuleNav } from './SectionModuleNav'
import { PersonalForm } from './forms/PersonalForm'
import { JobIntentionForm } from './forms/JobIntentionForm'
import { ExamInfoForm } from './forms/ExamInfoForm'
import { ExperienceForm } from './forms/ExperienceForm'
import { EducationForm } from './forms/EducationForm'
import { ProjectForm } from './forms/ProjectForm'
import { CampusForm } from './forms/CampusForm'
import { SkillsForm } from './forms/SkillsForm'
import { HonorsForm } from './forms/HonorsForm'
import { SelfEvaluationForm } from './forms/SelfEvaluationForm'
import { HobbiesForm } from './forms/HobbiesForm'
import { CustomForm } from './forms/CustomForm'

interface Props {
  data: ResumeData
  activeSection: SectionId
  onSectionChange: (section: SectionId) => void
  onChange: (data: ResumeData) => void
}

export function EditorPanel({
  data,
  activeSection,
  onSectionChange,
  onChange,
}: Props) {
  const [expanded, setExpanded] = useState(true)
  const isProfessional = data.template === 'classic-blue-business'
  const isSidebar = ['blue-sidebar', 'green-sidebar', 'fashion-modern'].includes(data.template)

  return (
    <div className={`editor-panel${expanded ? '' : ' editor-panel--collapsed'}`}>
      <button
        type="button"
        className="editor-panel-toggle"
        onClick={() => setExpanded((v) => !v)}
        title={expanded ? '收起编辑区' : '展开编辑区'}
        aria-expanded={expanded}
        aria-label={expanded ? '收起编辑区' : '展开编辑区'}
      >
        <svg
          className="editor-panel-toggle-icon"
          width="16"
          height="12"
          viewBox="0 0 16 12"
          fill="none"
          aria-hidden
        >
          <path
            d="M1 1.5 L8 5.5 L15 1.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M1 5.5 L8 9.5 L15 5.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <SectionModuleNav
        modules={data.modules}
        activeSection={activeSection}
        onSectionChange={onSectionChange}
        onChange={(modules) => onChange({ ...data, modules })}
      />

      <div className="editor-content">
        {activeSection === 'personal' && (
          <PersonalForm
            data={data.personal}
            showExtended={isProfessional || isSidebar}
            onChange={(personal) => onChange({ ...data, personal })}
          />
        )}
        {activeSection === 'jobIntention' && (
          <JobIntentionForm
            data={data.jobIntention}
            onChange={(jobIntention) => onChange({ ...data, jobIntention })}
          />
        )}
        {activeSection === 'examInfo' && (
          <ExamInfoForm
            data={data.examInfo}
            onChange={(examInfo) => onChange({ ...data, examInfo })}
          />
        )}
        {activeSection === 'experience' && (
          <ExperienceForm
            items={data.experiences}
            onChange={(experiences) => onChange({ ...data, experiences })}
          />
        )}
        {activeSection === 'internship' && (
          <ExperienceForm
            items={data.internships}
            title="实习经验"
            addLabel="+ 新增一条 实习经验"
            companyLabel="公司名称"
            descriptionHint="实习经验的描述与目标岗位的招聘要求尽量匹配，突出个人成果"
            onChange={(internships) => onChange({ ...data, internships })}
          />
        )}
        {activeSection === 'education' && (
          <EducationForm
            items={data.educations}
            onChange={(educations) => onChange({ ...data, educations })}
          />
        )}
        {activeSection === 'projects' && (
          <ProjectForm
            items={data.projects}
            onChange={(projects) => onChange({ ...data, projects })}
          />
        )}
        {activeSection === 'campus' && (
          <CampusForm
            items={data.campusActivities}
            onChange={(campusActivities) => onChange({ ...data, campusActivities })}
          />
        )}
        {activeSection === 'skills' && (
          <SkillsForm
            skills={data.skills}
            mode={isProfessional || isSidebar ? 'full' : 'simple'}
            onChange={(skills) => onChange({ ...data, skills })}
          />
        )}
        {activeSection === 'honors' && (
          <HonorsForm
            items={data.honors}
            onChange={(honors) => onChange({ ...data, honors })}
          />
        )}
        {activeSection === 'selfEvaluation' && (
          <SelfEvaluationForm
            summary={data.personal.summary}
            onChange={(summary) =>
              onChange({ ...data, personal: { ...data.personal, summary } })
            }
          />
        )}
        {activeSection === 'hobbies' && (
          <HobbiesForm
            data={data.hobbies}
            onChange={(hobbies) => onChange({ ...data, hobbies })}
          />
        )}
        {activeSection === 'custom' && (
          <CustomForm
            data={data.custom}
            onChange={(custom) => onChange({ ...data, custom })}
          />
        )}
      </div>
    </div>
  )
}
