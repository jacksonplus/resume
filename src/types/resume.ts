import {
  createDefaultModules,
  mergeModules,
  type ModuleConfig,
  type ModuleId,
  type SectionId,
} from './modules'

export type { ModuleConfig, ModuleId, SectionId }

export interface PersonalInfo {
  name: string
  title: string
  email: string
  phone: string
  location: string
  summary: string
  website: string
  github: string
  gender: string
  age: string
  birthDate: string
  hometown: string
  workYears: string
  maritalStatus: string
  avatar: string
  showAvatar: boolean
  subtitle: string
}

export interface JobIntention {
  position: string
  city: string
  expectedSalary: string
  availableDate: string
}

export interface ExamCourse {
  id: string
  name: string
  score: string
}

export interface ExamInfo {
  school: string
  major: string
  courses: ExamCourse[]
}

export interface Experience {
  id: string
  company: string
  position: string
  startDate: string
  endDate: string
  current: boolean
  description: string
}

export interface Education {
  id: string
  school: string
  degree: string
  major: string
  startDate: string
  endDate: string
  description: string
  grades: string
  courses: string
}

export interface Project {
  id: string
  name: string
  role: string
  startDate: string
  endDate: string
  description: string
  technologies: string
}

export interface CampusActivity {
  id: string
  name: string
  role: string
  startDate: string
  endDate: string
  current: boolean
  description: string
}

export interface SkillBar {
  id: string
  name: string
  level: number
  label: string
}

export interface SkillsInfo {
  description: string
  bars: SkillBar[]
  tags: string[]
}

export interface Honor {
  id: string
  content: string
}

export interface HobbiesInfo {
  description: string
  tags: string[]
}

export interface CustomSection {
  title: string
  content: string
}

export interface ResumeSettings {
  themeColor: string
  showCover: boolean
  showLetter: boolean
  moduleGap: number
  lineHeight: number
  pagePadding: number
  fontFamily: string
  fontSize: number
  language: string
}

export type TemplateId =
  | 'blue-sidebar'
  | 'black-minimal'
  | 'green-sidebar'
  | 'classic-blue-business'
  | 'fashion-modern'
  | 'timeline'
  | 'modern'

export interface ResumeData {
  personal: PersonalInfo
  jobIntention: JobIntention
  examInfo: ExamInfo
  experiences: Experience[]
  educations: Education[]
  internships: Experience[]
  campusActivities: CampusActivity[]
  skills: SkillsInfo
  honors: Honor[]
  hobbies: HobbiesInfo
  custom: CustomSection
  projects: Project[]
  modules: ModuleConfig[]
  template: TemplateId
  settings: ResumeSettings
}

export const createId = () => crypto.randomUUID()

export const defaultResumeData = (templateId: TemplateId = 'blue-sidebar'): ResumeData => ({
  personal: {
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    summary: '',
    website: '',
    github: '',
    gender: '',
    age: '',
    birthDate: '',
    hometown: '',
    workYears: '',
    maritalStatus: '',
    avatar: '',
    showAvatar: false,
    subtitle: '努力超越自己，每天进步一点点',
  },
  jobIntention: {
    position: '',
    city: '',
    expectedSalary: '',
    availableDate: '',
  },
  examInfo: {
    school: '',
    major: '',
    courses: [],
  },
  experiences: [],
  educations: [],
  internships: [],
  campusActivities: [],
  skills: {
    description: '',
    bars: [],
    tags: [],
  },
  honors: [],
  hobbies: {
    description: '',
    tags: [],
  },
  custom: {
    title: '自定义',
    content: '',
  },
  projects: [],
  modules: createDefaultModules(templateId),
  template: templateId,
  settings: {
    themeColor: '#337ab7',
    showCover: false,
    showLetter: false,
    moduleGap: 25,
    lineHeight: 0.7,
    pagePadding: 30,
    fontFamily: 'Microsoft YaHei, sans-serif',
    fontSize: 13,
    language: 'zh-CN',
  },
})

const LEGACY_TEMPLATE_MAP: Record<string, TemplateId> = {
  classic: 'blue-sidebar',
  'professional-general': 'blue-sidebar',
}

export function migrateResumeData(raw: Partial<ResumeData>): ResumeData {
  const rawTemplate = raw.template as string | undefined
  const mappedTemplate =
    rawTemplate && LEGACY_TEMPLATE_MAP[rawTemplate]
      ? LEGACY_TEMPLATE_MAP[rawTemplate]
      : rawTemplate
  const templateId = (mappedTemplate ?? 'blue-sidebar') as TemplateId
  const defaults = defaultResumeData(templateId)
  const merged = { ...defaults, ...raw, template: templateId }

  if (Array.isArray(raw.skills)) {
    merged.skills = { description: '', bars: [], tags: raw.skills as unknown as string[] }
  } else if (raw.skills) {
    merged.skills = { ...defaults.skills, ...raw.skills }
  }

  merged.personal = { ...defaults.personal, ...raw.personal }
  merged.jobIntention = { ...defaults.jobIntention, ...raw.jobIntention }
  merged.examInfo = { ...defaults.examInfo, ...raw.examInfo }
  merged.hobbies = { ...defaults.hobbies, ...raw.hobbies }
  merged.custom = { ...defaults.custom, ...raw.custom }
  merged.settings = { ...defaults.settings, ...raw.settings }
  merged.modules = mergeModules(raw.modules, templateId)

  merged.educations = (raw.educations ?? []).map((edu) => ({
    ...edu,
    grades: edu.grades ?? '',
    courses: edu.courses ?? '',
  }))

  merged.internships = raw.internships ?? []
  merged.campusActivities = raw.campusActivities ?? []

  return merged
}
