import { BlueSidebarTemplate } from './BlueSidebarTemplate'
import { BlackMinimalTemplate } from './BlackMinimalTemplate'
import { GreenSidebarTemplate } from './GreenSidebarTemplate'
import { ClassicBlueBusinessTemplate } from './ClassicBlueBusinessTemplate'
import { FashionModernTemplate } from './FashionModernTemplate'
import { TimelineTemplate } from './TimelineTemplate'
import { ModernTemplate } from '../components/preview/ModernTemplate'
import type { TemplateDefinition } from './types'

export const COLOR_PRESETS = [
  '#337ab7',
  '#2c3e50',
  '#1e3a5f',
  '#27ae60',
  '#16a085',
  '#2980b9',
  '#8e44ad',
  '#c0392b',
  '#e91e63',
  '#f39c12',
  '#00bcd4',
  '#2d3436',
  '#d9534f',
  '#20c997',
  '#6366f1',
  '#0ea5e9',
]

export const TEMPLATE_REGISTRY: TemplateDefinition[] = [
  {
    meta: {
      id: 'blue-sidebar',
      name: '人气蓝色左右结构模板',
      description: '深蓝侧栏 + 白色主体，适合应届生和互联网岗位',
      category: '左右分栏',
      source: '全民简历',
      thumbnail: '/templates/1015.png',
      colorPresets: ['#1e3a5f', '#2563eb', '#337ab7', '#2c3e50', '#6366f1'],
      defaultTheme: { primary: '#1e3a5f', primaryLight: '#eef3f9' },
    },
    Component: BlueSidebarTemplate,
  },
  {
    meta: {
      id: 'black-minimal',
      name: '黑色极简线条简历模板',
      description: '极简黑白线条，干净利落，适合设计和技术岗位',
      category: '简洁',
      source: '全民简历',
      thumbnail: '/templates/1045.png',
      colorPresets: ['#2d3436', '#1a1a1a', '#374151', '#2c3e50'],
      defaultTheme: { primary: '#2d3436', primaryLight: '#f5f5f5' },
    },
    Component: BlackMinimalTemplate,
  },
  {
    meta: {
      id: 'green-sidebar',
      name: '热门经典分栏简历模板',
      description: '绿色侧栏分栏布局，稳重大气',
      category: '左右分栏',
      source: '全民简历',
      thumbnail: '/templates/1008.png',
      colorPresets: ['#27ae60', '#16a085', '#2ecc71', '#1e8449'],
      defaultTheme: { primary: '#27ae60', primaryLight: '#eafaf1' },
    },
    Component: GreenSidebarTemplate,
  },
  {
    meta: {
      id: 'classic-blue-business',
      name: '经典蓝色商务简历模板',
      description: '蓝色商务头部，适合金融、行政、管理岗位',
      category: '商务',
      source: '全民简历',
      thumbnail: '/templates/1033.png',
      colorPresets: ['#337ab7', '#2563eb', '#1e40af', '#2980b9'],
      defaultTheme: { primary: '#337ab7', primaryLight: '#eff6ff' },
    },
    Component: ClassicBlueBusinessTemplate,
  },
  {
    meta: {
      id: 'fashion-modern',
      name: '时尚前卫的通用简历模板',
      description: '灰色侧栏 + 红色强调，适合产品、运营岗位',
      category: '时尚',
      source: '全民简历',
      thumbnail: '/templates/1011.png',
      colorPresets: ['#d9534f', '#e74c3c', '#6366f1', '#2d3436'],
      defaultTheme: { primary: '#d9534f', primaryLight: '#fdf2f2' },
    },
    Component: FashionModernTemplate,
  },
  {
    meta: {
      id: 'timeline',
      name: '时间轴个人简历模板',
      description: '时间轴布局，清晰展示经历脉络',
      category: '时间轴',
      source: '全民简历',
      thumbnail: '/templates/1020.png',
      colorPresets: ['#337ab7', '#20c997', '#6366f1', '#8e44ad'],
      defaultTheme: { primary: '#337ab7', primaryLight: '#eef3f9' },
    },
    Component: TimelineTemplate,
  },
  {
    meta: {
      id: 'modern',
      name: '现代侧边栏模板',
      description: '左右分栏，信息层次清晰',
      category: '现代',
      source: '内置',
      thumbnail: '',
      colorPresets: ['#1e293b', '#2563eb', '#7c3aed'],
      defaultTheme: { primary: '#1e293b', primaryLight: '#f1f5f9' },
    },
    Component: ModernTemplate,
  },
]

export function getTemplate(id: string) {
  return TEMPLATE_REGISTRY.find((t) => t.meta.id === id) ?? TEMPLATE_REGISTRY[0]
}

export function getTemplateMeta(id: string) {
  return getTemplate(id).meta
}
