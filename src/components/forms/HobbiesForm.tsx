import { useState } from 'react'
import { FormField } from './FormField'
import type { HobbiesInfo } from '../../types/resume'

const PRESET_HOBBIES = [
  '篮球',
  '跑步',
  '唱歌',
  '跳舞',
  '摄影',
  '旅游',
  '健身',
  '宠物',
  '园艺',
  '桌游',
  '爬山',
  '阅读',
]

interface Props {
  data: HobbiesInfo
  onChange: (data: HobbiesInfo) => void
}

export function HobbiesForm({ data, onChange }: Props) {
  const [customInput, setCustomInput] = useState('')

  const toggleTag = (tag: string) => {
    const tags = data.tags.includes(tag)
      ? data.tags.filter((t) => t !== tag)
      : [...data.tags, tag]
    onChange({ ...data, tags })
  }

  const addCustom = () => {
    const tag = customInput.trim()
    if (!tag || data.tags.includes(tag)) return
    onChange({ ...data, tags: [...data.tags, tag] })
    setCustomInput('')
  }

  return (
    <div className="form-section">
      <h2>兴趣爱好</h2>
      <FormField label="兴趣爱好描述" hint="非必填">
        <textarea
          rows={4}
          value={data.description}
          onChange={(e) => onChange({ ...data, description: e.target.value })}
          placeholder="兴趣爱好内容描述，非必填。"
        />
      </FormField>

      <p className="section-desc">点击下方标签快速添加</p>
      <div className="preset-tags">
        {PRESET_HOBBIES.map((tag) => (
          <button
            key={tag}
            type="button"
            className={`preset-tag ${data.tags.includes(tag) ? 'active' : ''}`}
            onClick={() => toggleTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="inline-field-row">
        <input
          type="text"
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          placeholder="请输入自定义名称"
          onKeyDown={(e) => e.key === 'Enter' && addCustom()}
        />
        <button type="button" className="btn btn-secondary btn-sm" onClick={addCustom}>
          + 添加自定义兴趣爱好
        </button>
      </div>

      {data.tags.length > 0 && (
        <div className="selected-tags">
          {data.tags.map((tag) => (
            <span key={tag} className="selected-tag">
              {tag}
              <button type="button" onClick={() => toggleTag(tag)} aria-label="移除">
                ×
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
