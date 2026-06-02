import { FormField } from './FormField'
import { createId, type Experience } from '../../types/resume'

interface Props {
  items: Experience[]
  onChange: (items: Experience[]) => void
  title?: string
  addLabel?: string
  companyLabel?: string
  descriptionHint?: string
}

export function ExperienceForm({
  items,
  onChange,
  title = '工作经历',
  addLabel = '+ 新增一条 工作经历',
  companyLabel = '公司名称',
  descriptionHint = '详细描述职责范围、工作任务及取得的成绩，尽量具体简洁',
}: Props) {
  const add = () => {
    onChange([
      ...items,
      {
        id: createId(),
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        current: false,
        description: '',
      },
    ])
  }

  const update = (id: string, field: keyof Experience, value: string | boolean) => {
    onChange(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)))
  }

  const remove = (id: string) => {
    onChange(items.filter((item) => item.id !== id))
  }

  return (
    <div className="form-section">
      <div className="section-header">
        <h2>{title}</h2>
        <button type="button" className="btn btn-secondary btn-sm" onClick={add}>
          {addLabel}
        </button>
      </div>

      {items.length === 0 && (
        <p className="empty-hint">暂无工作经历，点击上方按钮添加</p>
      )}

      {items.map((item, index) => (
        <div key={item.id} className="card-item">
          <div className="card-item-header">
            <span className="card-item-title">经历 {index + 1}</span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => remove(item.id)}
            >
              删除
            </button>
          </div>
          <div className="form-grid">
            <FormField label={companyLabel}>
              <input
                type="text"
                value={item.company}
                onChange={(e) => update(item.id, 'company', e.target.value)}
                placeholder="某某科技有限公司"
              />
            </FormField>
            <FormField label="职位">
              <input
                type="text"
                value={item.position}
                onChange={(e) => update(item.id, 'position', e.target.value)}
                placeholder="高级前端工程师"
              />
            </FormField>
            <FormField label="开始时间">
              <input
                type="text"
                value={item.startDate}
                onChange={(e) => update(item.id, 'startDate', e.target.value)}
                placeholder="2022.03"
              />
            </FormField>
            <FormField label="结束时间">
              <input
                type="text"
                value={item.endDate}
                onChange={(e) => update(item.id, 'endDate', e.target.value)}
                placeholder="2024.06"
                disabled={item.current}
              />
            </FormField>
          </div>
          <label className="checkbox-field">
            <input
              type="checkbox"
              checked={item.current}
              onChange={(e) => update(item.id, 'current', e.target.checked)}
            />
            至今
          </label>
          <FormField label="工作描述" hint={descriptionHint}>
            <textarea
              rows={4}
              value={item.description}
              onChange={(e) => update(item.id, 'description', e.target.value)}
              placeholder="负责核心业务前端架构设计与开发&#10;性能优化使首屏加载时间降低 40%"
            />
          </FormField>
        </div>
      ))}
    </div>
  )
}
