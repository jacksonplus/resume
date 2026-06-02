import type { CSSProperties } from 'react'
import type { ResumeSettings } from '../types/resume'

export const FONT_OPTIONS = [
  { value: 'Microsoft YaHei, sans-serif', label: '微软雅黑' },
  { value: 'SimSun, serif', label: '宋体' },
  { value: 'SimHei, sans-serif', label: '黑体' },
  { value: 'PingFang SC, sans-serif', label: '苹方' },
  { value: 'Helvetica Neue, Helvetica, Arial, sans-serif', label: 'Helvetica' },
  { value: 'Georgia, serif', label: 'Georgia' },
] as const

export const FONT_SIZE_OPTIONS = [11, 12, 13, 14, 15, 16] as const

export const LANGUAGE_OPTIONS = [
  { value: 'zh-CN', label: '中文（简体）' },
  { value: 'en', label: 'English' },
] as const

export const SPACING_DEFAULTS = {
  moduleGap: 25,
  lineHeight: 0.7,
  pagePadding: 30,
} as const

export function toCssLineHeight(value: number): number {
  return value + 1
}

export function buildResumeStyleVars(settings: ResumeSettings): CSSProperties {
  const titleSize = settings.fontSize + 2
  return {
    '--resume-module-gap': `${settings.moduleGap}px`,
    '--resume-line-height': String(toCssLineHeight(settings.lineHeight)),
    '--resume-page-padding': `${settings.pagePadding}px`,
    '--resume-font-family': settings.fontFamily,
    '--resume-font-size': `${settings.fontSize}px`,
    '--resume-title-font-size': `${titleSize}px`,
  } as CSSProperties
}
