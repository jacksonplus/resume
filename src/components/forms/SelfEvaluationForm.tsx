import { FormField } from './FormField'

interface Props {
  summary: string
  onChange: (summary: string) => void
}

export function SelfEvaluationForm({ summary, onChange }: Props) {
  return (
    <div className="form-section">
      <h2>自我评价</h2>
      <FormField label="自我评价" hint="突出个人优势，尽量简洁">
        <textarea
          rows={6}
          value={summary}
          onChange={(e) => onChange(e.target.value)}
          placeholder="工作积极认真，负责，善于分析、解决问题，有较强的分析能力..."
        />
      </FormField>
    </div>
  )
}
