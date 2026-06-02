import type { CSSProperties, ReactNode } from 'react'
import type { ResumeData } from '../../types/resume'
import { getVisibleModules } from '../../types/modules'
import { getSectionTitle, hasModuleContent, renderModuleContent } from './renderModule'

interface SectionProps {
  data: ResumeData
  moduleId: Parameters<typeof renderModuleContent>[0]['moduleId']
  renderHeader: (title: string) => ReactNode
}

function ModuleSection({ data, moduleId, renderHeader }: SectionProps) {
  if (!hasModuleContent(data, moduleId)) return null
  const title = getSectionTitle(data, moduleId)
  const content = renderModuleContent({ data, moduleId, title })
  if (!content) return null

  return (
    <section className="pg-section" data-module={moduleId}>
      {renderHeader(title)}
      <div className="pg-section-body">{content}</div>
    </section>
  )
}

interface LayoutProps {
  data: ResumeData
  className: string
  style?: CSSProperties
  renderHeader: (title: string) => ReactNode
  header?: ReactNode
  sidebar?: ReactNode
  sidebarModules?: Parameters<typeof renderModuleContent>[0]['moduleId'][]
  mainModules?: Parameters<typeof renderModuleContent>[0]['moduleId'][]
}

export function ModularLayout({
  data,
  className,
  style,
  renderHeader,
  header,
  sidebar,
  sidebarModules,
  mainModules,
}: LayoutProps) {
  const visible = getVisibleModules(data.modules).map((m) => m.id)
  const sidebarIds = sidebarModules ?? []
  const mainIds = mainModules ?? visible.filter((id) => !sidebarIds.includes(id) && id !== 'personal')

  const sidebarContent = sidebar ?? (
    sidebarIds.map((id) => (
      <ModuleSection key={id} data={data} moduleId={id} renderHeader={renderHeader} />
    ))
  )

  const mainContent = mainIds.map((id) => (
    <ModuleSection key={id} data={data} moduleId={id} renderHeader={renderHeader} />
  ))

  return (
    <div className={className} style={style}>
      {header}
      {sidebar ? (
        <div className="tpl-split">
          <aside className="tpl-sidebar">{sidebarContent}</aside>
          <main className="tpl-main">{mainContent}</main>
        </div>
      ) : (
        mainContent
      )}
    </div>
  )
}

export { ModuleSection, renderModuleContent, getSectionTitle, hasModuleContent }
export { DefaultAvatar, SkillBars } from './renderModule'
