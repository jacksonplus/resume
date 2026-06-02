import { FormField } from './FormField'
import { createId, type ExamInfo } from '../../types/resume'

interface Props {
  data: ExamInfo
  onChange: (data: ExamInfo) => void
}

export function ExamInfoForm({ data, onChange }: Props) {
  const update = (field: 'school' | 'major', value: string) => {
    onChange({ ...data, [field]: value })
  }

  const addCourse = () => {
    onChange({
      ...data,
      courses: [...data.courses, { id: createId(), name: '', score: '' }],
    })
  }

  const updateCourse = (id: string, field: 'name' | 'score', value: string) => {
    onChange({
      ...data,
      courses: data.courses.map((c) => (c.id === id ? { ...c, [field]: value } : c)),
    })
  }

  const removeCourse = (id: string) => {
    onChange({ ...data, courses: data.courses.filter((c) => c.id !== id) })
  }

  return (
    <div className="form-section">
      <h2>报考信息</h2>
      <div className="form-grid">
        <FormField label="报考院校">
          <input
            type="text"
            value={data.school}
            onChange={(e) => update('school', e.target.value)}
            placeholder="请输入报考院校"
          />
        </FormField>
        <FormField label="报考专业">
          <input
            type="text"
            value={data.major}
            onChange={(e) => update('major', e.target.value)}
            placeholder="请输入报考专业"
          />
        </FormField>
      </div>

      <div className="section-header">
        <h2>专业课成绩</h2>
        <button type="button" className="btn btn-secondary btn-sm" onClick={addCourse}>
          + 添加专业课成绩
        </button>
      </div>

      {data.courses.map((course) => (
        <div key={course.id} className="inline-field-row">
          <input
            type="text"
            value={course.name}
            onChange={(e) => updateCourse(course.id, 'name', e.target.value)}
            placeholder="专业课名称，例如：英语"
          />
          <span className="inline-sep">：</span>
          <input
            type="text"
            value={course.score}
            onChange={(e) => updateCourse(course.id, 'score', e.target.value)}
            placeholder="专业课成绩，例如：80"
          />
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => removeCourse(course.id)}
          >
            删除
          </button>
        </div>
      ))}
    </div>
  )
}
