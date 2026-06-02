import { FormField } from './FormField'
import { createId, type SkillsInfo } from '../../types/resume'

interface Props {
  skills: SkillsInfo
  onChange: (skills: SkillsInfo) => void
  mode?: 'simple' | 'full'
}

export function SkillsForm({ skills, onChange, mode = 'simple' }: Props) {
  const tagsValue = skills.tags.join(', ')

  const handleTagsChange = (text: string) => {
    const parsed = text
      .split(/[,，、]/)
      .map((s) => s.trim())
      .filter(Boolean)
    onChange({ ...skills, tags: parsed })
  }

  const addBar = () => {
    onChange({
      ...skills,
      bars: [
        ...skills.bars,
        { id: createId(), name: '', level: 70, label: '良好' },
      ],
    })
  }

  const updateBar = (
    id: string,
    field: 'name' | 'level' | 'label',
    value: string | number,
  ) => {
    onChange({
      ...skills,
      bars: skills.bars.map((bar) =>
        bar.id === id ? { ...bar, [field]: value } : bar,
      ),
    })
  }

  const removeBar = (id: string) => {
    onChange({ ...skills, bars: skills.bars.filter((bar) => bar.id !== id) })
  }

  if (mode === 'simple') {
    return (
      <div className="form-section">
        <h2>专业技能</h2>
        <p className="section-desc">用逗号分隔各项技能，填写后将以标签形式展示</p>
        <textarea
          className="skills-input"
          rows={4}
          value={tagsValue}
          onChange={(e) => handleTagsChange(e.target.value)}
          placeholder="JavaScript, TypeScript, React, Vue, Node.js, Git"
        />
        {skills.tags.length > 0 && (
          <div className="skill-tags">
            {skills.tags.map((skill) => (
              <span key={skill} className="skill-tag">
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="form-section">
      <h2>技能特长</h2>
      <FormField label="技能描述" hint="每行一条，如语言能力、计算机、团队能力等">
        <textarea
          rows={5}
          value={skills.description}
          onChange={(e) => onChange({ ...skills, description: e.target.value })}
          placeholder={'语言能力：通过大学英语六级，全国大学生英语竞赛一等奖...\n计算机：通过全国计算机二级考试，熟练运用 Office 软件...\n团队能力：具有丰富的团队组建与扩充经验和项目管理经验...'}
        />
      </FormField>

      <div className="section-header">
        <h2>技能进度条</h2>
        <button type="button" className="btn btn-secondary btn-sm" onClick={addBar}>
          + 添加技能
        </button>
      </div>

      {skills.bars.length === 0 && (
        <p className="empty-hint">暂无技能进度条，如：计算机 80% 精通、英语 50% 良好</p>
      )}

      {skills.bars.map((bar, index) => (
        <div key={bar.id} className="card-item">
          <div className="card-item-header">
            <span className="card-item-title">技能 {index + 1}</span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => removeBar(bar.id)}
            >
              删除
            </button>
          </div>
          <div className="form-grid">
            <FormField label="技能名称">
              <input
                type="text"
                value={bar.name}
                onChange={(e) => updateBar(bar.id, 'name', e.target.value)}
                placeholder="计算机"
              />
            </FormField>
            <FormField label="熟练度标签">
              <input
                type="text"
                value={bar.label}
                onChange={(e) => updateBar(bar.id, 'label', e.target.value)}
                placeholder="精通"
              />
            </FormField>
          </div>
          <FormField label={`熟练度：${bar.level}%`}>
            <input
              type="range"
              min={0}
              max={100}
              value={bar.level}
              onChange={(e) => updateBar(bar.id, 'level', Number(e.target.value))}
            />
          </FormField>
        </div>
      ))}
    </div>
  )
}
