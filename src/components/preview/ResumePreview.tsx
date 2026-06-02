import { forwardRef, useMemo } from 'react'
import type { ResumeData, TemplateId } from '../../types/resume'
import { getTemplate } from '../../templates/registry'
import { buildResumeStyleVars } from '../../utils/resumeStyle'
import { createSampleData } from '../../data/sampleData'

interface Props {
  data: ResumeData
}

const sampleCache = new Map<TemplateId, ResumeData>()

function getSampleData(template: TemplateId): ResumeData {
  let sample = sampleCache.get(template)
  if (!sample) {
    sample = createSampleData(template)
    sampleCache.set(template, sample)
  }
  return sample
}

function mergeWithSample(realData: ResumeData): ResumeData {
  const sample = getSampleData(realData.template)

  const mergeObject = <T,>(base: T, override: T): T => {
    const result = { ...base } as Record<string, unknown>
    for (const key of Object.keys(result)) {
      const val = (override as Record<string, unknown>)[key]
      if (val === undefined || val === null) continue
      if (typeof val === 'string' && val === '') continue
      if (Array.isArray(val) && val.length === 0) continue
      result[key] = val
    }
    return result as T
  }

  return {
    ...sample,
    ...realData,
    personal: mergeObject(sample.personal, realData.personal),
    jobIntention: mergeObject(sample.jobIntention, realData.jobIntention),
    examInfo: mergeObject(sample.examInfo, realData.examInfo),
    experiences:
      realData.experiences.length > 0 ? realData.experiences : sample.experiences,
    educations:
      realData.educations.length > 0 ? realData.educations : sample.educations,
    internships:
      realData.internships.length > 0 ? realData.internships : sample.internships,
    campusActivities:
      realData.campusActivities.length > 0
        ? realData.campusActivities
        : sample.campusActivities,
    skills: mergeObject(sample.skills, realData.skills),
    honors: realData.honors.length > 0 ? realData.honors : sample.honors,
    hobbies: mergeObject(sample.hobbies, realData.hobbies),
    custom: mergeObject(sample.custom, realData.custom),
    projects: realData.projects.length > 0 ? realData.projects : sample.projects,
    settings: { ...sample.settings, ...realData.settings },
    modules: realData.modules.length > 0 ? realData.modules : sample.modules,
  }
}

export const ResumePreview = forwardRef<HTMLDivElement, Props>(function ResumePreview(
  { data },
  ref,
) {
  const { Component } = getTemplate(data.template)
  const styleVars = buildResumeStyleVars(data.settings)
  const previewData = useMemo(() => mergeWithSample(data), [data])

  return (
    <div ref={ref} className="resume-preview-paper resume-style-root" style={styleVars}>
      <Component data={previewData} />
    </div>
  )
})
