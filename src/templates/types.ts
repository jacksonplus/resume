import type { ComponentType } from 'react'
import type { ResumeData, TemplateId } from '../types/resume'

export interface TemplateTheme {
  primary: string
  primaryLight: string
}

export interface TemplateMeta {
  id: TemplateId
  name: string
  description: string
  category: string
  source?: string
  thumbnail?: string
  colorPresets: string[]
  defaultTheme: TemplateTheme
}

export interface TemplateProps {
  data: ResumeData
}

export interface TemplateDefinition {
  meta: TemplateMeta
  Component: ComponentType<TemplateProps>
}
