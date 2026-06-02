import { createId, defaultResumeData, type ResumeData, type TemplateId } from '../types/resume'

export function createSampleData(template: TemplateId): ResumeData {
  const base = defaultResumeData(template)

  return {
    ...base,
    personal: {
      ...base.personal,
      name: '张三',
      title: '高级前端工程师',
      email: 'zhangsan@example.com',
      phone: '138 0000 0000',
      location: '北京',
      summary:
        '5 年前端开发经验，擅长 React 生态与工程化建设。具备从 0 到 1 搭建中后台系统的能力，注重代码质量与用户体验。',
      website: 'https://zhangsan.dev',
      github: 'github.com/zhangsan',
      avatar: '/boy.png',
      showAvatar: true,
    },
    jobIntention: {
      position: '前端开发',
      city: '杭州',
      expectedSalary: '面议',
      availableDate: '一个月内到岗',
    },
    experiences: [
      {
        id: createId(),
        company: '某某科技有限公司',
        position: '高级前端工程师',
        startDate: '2022.03',
        endDate: '',
        current: true,
        description:
          '负责核心业务前端架构设计与开发，主导组件库建设\n性能优化使首屏加载时间降低 40%\n带领 3 人小组完成多个重点项目交付',
      },
    ],
    educations: [
      {
        id: createId(),
        school: '某某大学',
        degree: '本科',
        major: '计算机科学与技术',
        startDate: '2016.09',
        endDate: '2020.06',
        description: 'GPA 3.8/4.0，获国家奖学金',
        grades: '',
        courses: '',
      },
    ],
    skills: {
      description: '',
      bars: [],
      tags: ['JavaScript', 'TypeScript', 'React', 'Vue', 'Node.js', 'Git'],
    },
    projects: [
      {
        id: createId(),
        name: '企业级中后台系统',
        role: '前端负责人',
        startDate: '2023.01',
        endDate: '2023.12',
        technologies: 'React, TypeScript, Ant Design',
        description:
          '主导微前端架构改造，支持 5 个业务线独立部署\n日活用户 50 万+，页面加载速度提升 35%',
      },
    ],
    settings: {
      ...base.settings,
      themeColor: template === 'modern' ? '#1e293b' : '#2563eb',
    },
  }
}
