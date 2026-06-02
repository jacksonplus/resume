export type ModuleId =
  | 'personal'
  | 'jobIntention'
  | 'examInfo'
  | 'experience'
  | 'education'
  | 'projects'
  | 'internship'
  | 'campus'
  | 'skills'
  | 'honors'
  | 'selfEvaluation'
  | 'hobbies'
  | 'custom'

export type SectionId = ModuleId

export interface ModuleConfig {
  id: ModuleId
  title: string
  visible: boolean
  order: number
}

export const MODULE_LABELS: Record<ModuleId, string> = {
  personal: '基本信息',
  jobIntention: '求职岗位',
  examInfo: '报考信息',
  experience: '工作经历',
  education: '教育背景',
  projects: '项目经验',
  internship: '实习经验',
  campus: '校园经历',
  skills: '技能特长',
  honors: '荣誉证书',
  selfEvaluation: '自我评价',
  hobbies: '兴趣爱好',
  custom: '自定义',
}

/** 各模板下的模块默认可见性与排序 */
export const TEMPLATE_MODULE_DEFAULTS: Record<
  string,
  { id: ModuleId; visible: boolean; order: number }[]
> = {
  classic: [
    { id: 'personal', visible: true, order: 0 },
    { id: 'jobIntention', visible: true, order: 1 },
    { id: 'examInfo', visible: false, order: 2 },
    { id: 'experience', visible: true, order: 3 },
    { id: 'education', visible: true, order: 4 },
    { id: 'projects', visible: true, order: 5 },
    { id: 'internship', visible: false, order: 6 },
    { id: 'campus', visible: false, order: 7 },
    { id: 'skills', visible: true, order: 8 },
    { id: 'honors', visible: false, order: 9 },
    { id: 'selfEvaluation', visible: true, order: 10 },
    { id: 'hobbies', visible: false, order: 11 },
    { id: 'custom', visible: false, order: 12 },
  ],
  modern: [
    { id: 'personal', visible: true, order: 0 },
    { id: 'jobIntention', visible: true, order: 1 },
    { id: 'examInfo', visible: false, order: 2 },
    { id: 'experience', visible: true, order: 3 },
    { id: 'education', visible: true, order: 4 },
    { id: 'projects', visible: true, order: 5 },
    { id: 'internship', visible: false, order: 6 },
    { id: 'campus', visible: false, order: 7 },
    { id: 'skills', visible: true, order: 8 },
    { id: 'honors', visible: false, order: 9 },
    { id: 'selfEvaluation', visible: true, order: 10 },
    { id: 'hobbies', visible: false, order: 11 },
    { id: 'custom', visible: false, order: 12 },
  ],
  'blue-sidebar': [
    { id: 'personal', visible: true, order: 0 },
    { id: 'jobIntention', visible: true, order: 1 },
    { id: 'examInfo', visible: false, order: 2 },
    { id: 'education', visible: true, order: 3 },
    { id: 'experience', visible: true, order: 4 },
    { id: 'projects', visible: true, order: 5 },
    { id: 'internship', visible: true, order: 6 },
    { id: 'campus', visible: false, order: 7 },
    { id: 'skills', visible: true, order: 8 },
    { id: 'honors', visible: true, order: 9 },
    { id: 'selfEvaluation', visible: true, order: 10 },
    { id: 'hobbies', visible: true, order: 11 },
    { id: 'custom', visible: false, order: 12 },
  ],
  'black-minimal': [
    { id: 'personal', visible: true, order: 0 },
    { id: 'jobIntention', visible: true, order: 1 },
    { id: 'examInfo', visible: false, order: 2 },
    { id: 'education', visible: true, order: 3 },
    { id: 'experience', visible: true, order: 4 },
    { id: 'projects', visible: true, order: 5 },
    { id: 'internship', visible: false, order: 6 },
    { id: 'campus', visible: false, order: 7 },
    { id: 'skills', visible: true, order: 8 },
    { id: 'honors', visible: true, order: 9 },
    { id: 'selfEvaluation', visible: true, order: 10 },
    { id: 'hobbies', visible: false, order: 11 },
    { id: 'custom', visible: false, order: 12 },
  ],
  'green-sidebar': [
    { id: 'personal', visible: true, order: 0 },
    { id: 'jobIntention', visible: true, order: 1 },
    { id: 'examInfo', visible: false, order: 2 },
    { id: 'education', visible: true, order: 3 },
    { id: 'experience', visible: true, order: 4 },
    { id: 'projects', visible: false, order: 5 },
    { id: 'internship', visible: false, order: 6 },
    { id: 'campus', visible: false, order: 7 },
    { id: 'skills', visible: true, order: 8 },
    { id: 'honors', visible: true, order: 9 },
    { id: 'selfEvaluation', visible: true, order: 10 },
    { id: 'hobbies', visible: false, order: 11 },
    { id: 'custom', visible: false, order: 12 },
  ],
  'classic-blue-business': [
    { id: 'personal', visible: true, order: 0 },
    { id: 'jobIntention', visible: true, order: 1 },
    { id: 'examInfo', visible: false, order: 2 },
    { id: 'experience', visible: true, order: 3 },
    { id: 'education', visible: true, order: 4 },
    { id: 'projects', visible: false, order: 5 },
    { id: 'internship', visible: false, order: 6 },
    { id: 'campus', visible: false, order: 7 },
    { id: 'skills', visible: true, order: 8 },
    { id: 'honors', visible: true, order: 9 },
    { id: 'selfEvaluation', visible: true, order: 10 },
    { id: 'hobbies', visible: false, order: 11 },
    { id: 'custom', visible: false, order: 12 },
  ],
  'fashion-modern': [
    { id: 'personal', visible: true, order: 0 },
    { id: 'jobIntention', visible: true, order: 1 },
    { id: 'examInfo', visible: false, order: 2 },
    { id: 'education', visible: true, order: 3 },
    { id: 'experience', visible: true, order: 4 },
    { id: 'projects', visible: true, order: 5 },
    { id: 'internship', visible: true, order: 6 },
    { id: 'campus', visible: false, order: 7 },
    { id: 'skills', visible: true, order: 8 },
    { id: 'honors', visible: true, order: 9 },
    { id: 'selfEvaluation', visible: true, order: 10 },
    { id: 'hobbies', visible: false, order: 11 },
    { id: 'custom', visible: false, order: 12 },
  ],
  timeline: [
    { id: 'personal', visible: true, order: 0 },
    { id: 'jobIntention', visible: true, order: 1 },
    { id: 'examInfo', visible: false, order: 2 },
    { id: 'education', visible: true, order: 3 },
    { id: 'experience', visible: true, order: 4 },
    { id: 'projects', visible: true, order: 5 },
    { id: 'internship', visible: true, order: 6 },
    { id: 'campus', visible: true, order: 7 },
    { id: 'skills', visible: true, order: 8 },
    { id: 'honors', visible: true, order: 9 },
    { id: 'selfEvaluation', visible: true, order: 10 },
    { id: 'hobbies', visible: false, order: 11 },
    { id: 'custom', visible: false, order: 12 },
  ],
}

export function createDefaultModules(templateId: string): ModuleConfig[] {
  const defaults =
    TEMPLATE_MODULE_DEFAULTS[templateId] ?? TEMPLATE_MODULE_DEFAULTS['blue-sidebar']
  return defaults.map((d) => ({
    id: d.id,
    title: MODULE_LABELS[d.id],
    visible: d.visible,
    order: d.order,
  }))
}

export function getVisibleModules(modules: ModuleConfig[]): ModuleConfig[] {
  return [...modules].filter((m) => m.visible).sort((a, b) => a.order - b.order)
}

export function getModuleTitle(modules: ModuleConfig[], id: ModuleId): string {
  return modules.find((m) => m.id === id)?.title ?? MODULE_LABELS[id]
}

export function toggleModuleVisibility(
  modules: ModuleConfig[],
  id: ModuleId,
): ModuleConfig[] {
  return modules.map((m) => (m.id === id ? { ...m, visible: !m.visible } : m))
}

export function moveModule(
  modules: ModuleConfig[],
  id: ModuleId,
  direction: 'left' | 'right',
): ModuleConfig[] {
  const sorted = [...modules].sort((a, b) => a.order - b.order)
  const index = sorted.findIndex((m) => m.id === id)
  if (index === -1) return modules
  const swapIndex = direction === 'left' ? index - 1 : index + 1
  if (swapIndex < 0 || swapIndex >= sorted.length) return modules

  const newSorted = [...sorted]
  const tempOrder = newSorted[index].order
  newSorted[index] = { ...newSorted[index], order: newSorted[swapIndex].order }
  newSorted[swapIndex] = { ...newSorted[swapIndex], order: tempOrder }
  return newSorted
}

export function updateModuleTitle(
  modules: ModuleConfig[],
  id: ModuleId,
  title: string,
): ModuleConfig[] {
  return modules.map((m) => (m.id === id ? { ...m, title: title.trim() || MODULE_LABELS[id] } : m))
}

export function mergeModules(
  existing: ModuleConfig[] | undefined,
  templateId: string,
): ModuleConfig[] {
  const defaults = createDefaultModules(templateId)
  if (!existing || existing.length === 0) return defaults

  const existingMap = new Map(existing.map((m) => [m.id, m]))
  return defaults.map((d) => {
    const prev = existingMap.get(d.id)
    return prev ? { ...d, title: prev.title, visible: prev.visible, order: prev.order } : d
  })
}
