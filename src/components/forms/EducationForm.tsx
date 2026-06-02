import { FormField } from './FormField'
import { createId, type Education } from '../../types/resume'

interface Props {
  items: Education[]
  onChange: (items: Education[]) => void
}

export function EducationForm({ items, onChange }: Props) {
  const add = () => {
    onChange([
      ...items,
      {
        id: createId(),
        school: '',
        degree: '',
        major: '',
        startDate: '',
        endDate: '',
        description: '',
        grades: '',
        courses: '',
      },
    ])
  }

  const update = (id: string, field: keyof Education, value: string) => {
    onChange(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)))
  }

  const remove = (id: string) => {
    onChange(items.filter((item) => item.id !== id))
  }

  return (
    <div className="form-section">
      <div className="section-header">
        <h2>教育背景</h2>
        <button type="button" className="btn btn-secondary btn-sm" onClick={add}>
          + 添加教育
        </button>
      </div>

      {items.length === 0 && (
        <p className="empty-hint">暂无教育背景，点击上方按钮添加</p>
      )}

      {items.map((item, index) => (
        <div key={item.id} className="card-item">
          <div className="card-item-header">
            <span className="card-item-title">教育 {index + 1}</span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => remove(item.id)}
            >
              删除
            </button>
          </div>
          <div className="form-grid">
            <FormField label="学校">
              <input
                type="text"
                value={item.school}
                onChange={(e) => update(item.id, 'school', e.target.value)}
                placeholder="某某大学"
              />
            </FormField>
            <FormField label="学历">
              <input
                type="text"
                value={item.degree}
                onChange={(e) => update(item.id, 'degree', e.target.value)}
                placeholder="本科"
              />
            </FormField>
            <FormField label="专业">
              <input
                type="text"
                value={item.major}
                onChange={(e) => update(item.id, 'major', e.target.value)}
                placeholder="计算机科学与技术"
              />
            </FormField>
            <FormField label="开始时间">
              <input
                type="text"
                value={item.startDate}
                onChange={(e) => update(item.id, 'startDate', e.target.value)}
                placeholder="2016.09"
              />
            </FormField>
            <FormField label="结束时间">
              <input
                type="text"
                value={item.endDate}
                onChange={(e) => update(item.id, 'endDate', e.target.value)}
                placeholder="2020.06"
              />
            </FormField>
          </div>
          <FormField label="补充说明">
            <textarea
              rows={2}
              value={item.description}
              onChange={(e) => update(item.id, 'description', e.target.value)}
              placeholder="主修课程、荣誉奖项等"
            />
          </FormField>
          <div className="form-grid">
            <FormField label="专业成绩">
              <input
                type="text"
                value={item.grades}
                onChange={(e) => update(item.id, 'grades', e.target.value)}
                placeholder="GPA 3.66/4.0（专业前 5%）"
              />
            </FormField>
            <FormField label="主修课程">
              <input
                type="text"
                value={item.courses}
                onChange={(e) => update(item.id, 'courses', e.target.value)}
                placeholder="基本会计、统计学、市场营销..."
              />
            </FormField>
          </div>
        </div>
      ))}
    </div>
  )
}
