import { FormField } from './FormField'
import type { CustomSection } from '../../types/resume'

interface Props {
  data: CustomSection
  onChange: (data: CustomSection) => void
}

export function CustomForm({ data, onChange }: Props) {
  return (
    <div className="form-section">
      <h2>自定义模块</h2>
      <FormField label="模块标题">
        <input
          type="text"
          value={data.title}
          onChange={(e) => onChange({ ...data, title: e.target.value })}
          placeholder="自定义"
        />
      </FormField>
      <FormField label="模块内容">
        <textarea
          rows={8}
          value={data.content}
          onChange={(e) => onChange({ ...data, content: e.target.value })}
          placeholder="输入你的自定义内容"
        />
      </FormField>
    </div>
  )
}
