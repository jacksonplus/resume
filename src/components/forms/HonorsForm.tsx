import { FormField } from './FormField'
import { createId, type Honor } from '../../types/resume'

interface Props {
  items: Honor[]
  onChange: (items: Honor[]) => void
}

export function HonorsForm({ items, onChange }: Props) {
  const add = () => {
    onChange([...items, { id: createId(), content: '' }])
  }

  const update = (id: string, content: string) => {
    onChange(items.map((item) => (item.id === id ? { ...item, content } : item)))
  }

  const remove = (id: string) => {
    onChange(items.filter((item) => item.id !== id))
  }

  return (
    <div className="form-section">
      <div className="section-header">
        <h2>荣誉证书</h2>
        <button type="button" className="btn btn-secondary btn-sm" onClick={add}>
          + 添加证书
        </button>
      </div>

      {items.length === 0 && (
        <p className="empty-hint">暂无荣誉证书，点击上方按钮添加</p>
      )}

      {items.map((item, index) => (
        <div key={item.id} className="card-item">
          <div className="card-item-header">
            <span className="card-item-title">证书 {index + 1}</span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => remove(item.id)}
            >
              删除
            </button>
          </div>
          <FormField label="证书内容">
            <textarea
              rows={2}
              value={item.content}
              onChange={(e) => update(item.id, e.target.value)}
              placeholder="英语四级，具备良好的听说读写能力..."
            />
          </FormField>
        </div>
      ))}
    </div>
  )
}
