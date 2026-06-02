import { FormField } from './FormField'
import type { JobIntention } from '../../types/resume'

interface Props {
  data: JobIntention
  onChange: (data: JobIntention) => void
}

export function JobIntentionForm({ data, onChange }: Props) {
  const update = (field: keyof JobIntention, value: string) => {
    onChange({ ...data, [field]: value })
  }

  return (
    <div className="form-section">
      <h2>求职意向</h2>
      <div className="form-grid">
        <FormField label="期望职位">
          <input
            type="text"
            value={data.position}
            onChange={(e) => update('position', e.target.value)}
            placeholder="行政专员"
          />
        </FormField>
        <FormField label="期望城市">
          <input
            type="text"
            value={data.city}
            onChange={(e) => update('city', e.target.value)}
            placeholder="北京"
          />
        </FormField>
        <FormField label="期望薪资">
          <input
            type="text"
            value={data.expectedSalary}
            onChange={(e) => update('expectedSalary', e.target.value)}
            placeholder="面议"
          />
        </FormField>
        <FormField label="到岗时间">
          <input
            type="text"
            value={data.availableDate}
            onChange={(e) => update('availableDate', e.target.value)}
            placeholder="随时到岗"
          />
        </FormField>
      </div>
    </div>
  )
}
