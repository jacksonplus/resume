import { FormField } from './FormField'
import { createId, type Project } from '../../types/resume'

interface Props {
  items: Project[]
  onChange: (items: Project[]) => void
}

export function ProjectForm({ items, onChange }: Props) {
  const add = () => {
    onChange([
      ...items,
      {
        id: createId(),
        name: '',
        role: '',
        startDate: '',
        endDate: '',
        description: '',
        technologies: '',
      },
    ])
  }

  const update = (id: string, field: keyof Project, value: string) => {
    onChange(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)))
  }

  const remove = (id: string) => {
    onChange(items.filter((item) => item.id !== id))
  }

  return (
    <div className="form-section">
      <div className="section-header">
        <h2>项目经历</h2>
        <button type="button" className="btn btn-secondary btn-sm" onClick={add}>
          + 添加项目
        </button>
      </div>

      {items.length === 0 && (
        <p className="empty-hint">暂无项目经历，点击上方按钮添加</p>
      )}

      {items.map((item, index) => (
        <div key={item.id} className="card-item">
          <div className="card-item-header">
            <span className="card-item-title">项目 {index + 1}</span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => remove(item.id)}
            >
              删除
            </button>
          </div>
          <div className="form-grid">
            <FormField label="项目名称">
              <input
                type="text"
                value={item.name}
                onChange={(e) => update(item.id, 'name', e.target.value)}
                placeholder="电商平台前端重构"
              />
            </FormField>
            <FormField label="担任角色">
              <input
                type="text"
                value={item.role}
                onChange={(e) => update(item.id, 'role', e.target.value)}
                placeholder="前端负责人"
              />
            </FormField>
            <FormField label="开始时间">
              <input
                type="text"
                value={item.startDate}
                onChange={(e) => update(item.id, 'startDate', e.target.value)}
                placeholder="2023.01"
              />
            </FormField>
            <FormField label="结束时间">
              <input
                type="text"
                value={item.endDate}
                onChange={(e) => update(item.id, 'endDate', e.target.value)}
                placeholder="2023.12"
              />
            </FormField>
            <FormField label="技术栈">
              <input
                type="text"
                value={item.technologies}
                onChange={(e) => update(item.id, 'technologies', e.target.value)}
                placeholder="React, TypeScript, Node.js"
              />
            </FormField>
          </div>
          <FormField label="项目描述" hint="每行一条，突出技术难点与业务成果">
            <textarea
              rows={4}
              value={item.description}
              onChange={(e) => update(item.id, 'description', e.target.value)}
              placeholder="主导微前端架构改造，支持 5 个业务线独立部署&#10;日活用户 50 万+，页面加载速度提升 35%"
            />
          </FormField>
        </div>
      ))}
    </div>
  )
}
