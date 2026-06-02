import { FormField } from './FormField'
import { createId, type CampusActivity } from '../../types/resume'

interface Props {
  items: CampusActivity[]
  onChange: (items: CampusActivity[]) => void
}

export function CampusForm({ items, onChange }: Props) {
  const add = () => {
    onChange([
      ...items,
      {
        id: createId(),
        name: '',
        role: '',
        startDate: '',
        endDate: '',
        current: false,
        description: '',
      },
    ])
  }

  const update = (id: string, field: keyof CampusActivity, value: string | boolean) => {
    onChange(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)))
  }

  const remove = (id: string) => {
    onChange(items.filter((item) => item.id !== id))
  }

  return (
    <div className="form-section">
      <div className="section-header">
        <h2>校园经历</h2>
        <button type="button" className="btn btn-secondary btn-sm" onClick={add}>
          + 新增一条 校园经历
        </button>
      </div>

      {items.length === 0 && (
        <p className="empty-hint">暂无校园经历，点击上方按钮添加</p>
      )}

      {items.map((item, index) => (
        <div key={item.id} className="card-item">
          <div className="card-item-header">
            <span className="card-item-title">经历 {index + 1}</span>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => remove(item.id)}>
              删除
            </button>
          </div>
          <div className="form-grid">
            <FormField label="经历名称">
              <input
                type="text"
                value={item.name}
                onChange={(e) => update(item.id, 'name', e.target.value)}
                placeholder="请输入经历名称"
              />
            </FormField>
            <FormField label="角色">
              <input
                type="text"
                value={item.role}
                onChange={(e) => update(item.id, 'role', e.target.value)}
                placeholder="请输入角色名称"
              />
            </FormField>
            <FormField label="开始时间">
              <input
                type="text"
                value={item.startDate}
                onChange={(e) => update(item.id, 'startDate', e.target.value)}
                placeholder="2019.09"
              />
            </FormField>
            <FormField label="结束时间">
              <input
                type="text"
                value={item.endDate}
                onChange={(e) => update(item.id, 'endDate', e.target.value)}
                placeholder="2020.06"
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
          <FormField label="经历描述" hint="描述校园经历的具体行动、内容与成果">
            <textarea
              rows={4}
              value={item.description}
              onChange={(e) => update(item.id, 'description', e.target.value)}
              placeholder="描述校园经历的具体行动，内容，成果。"
            />
          </FormField>
        </div>
      ))}
    </div>
  )
}
