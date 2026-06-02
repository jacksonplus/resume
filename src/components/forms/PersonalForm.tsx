import { FormField } from './FormField'
import type { PersonalInfo } from '../../types/resume'

interface Props {
  data: PersonalInfo
  onChange: (data: PersonalInfo) => void
  showExtended?: boolean
}

export function PersonalForm({ data, onChange, showExtended }: Props) {
  const update = (field: keyof PersonalInfo, value: string | boolean) => {
    onChange({ ...data, [field]: value })
  }

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => update('avatar', reader.result as string)
    reader.readAsDataURL(file)
  }

  return (
    <div className="form-section">
      <h2>基本信息</h2>
      <div className={showExtended ? 'form-grid-4' : 'form-grid'}>
        <FormField label="姓名">
          <input
            type="text"
            value={data.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="张三"
          />
        </FormField>
        {showExtended && (
          <>
            <FormField label="性别">
              <input
                type="text"
                value={data.gender}
                onChange={(e) => update('gender', e.target.value)}
                placeholder="男"
              />
            </FormField>
            <FormField label="年龄">
              <input
                type="text"
                value={data.age}
                onChange={(e) => update('age', e.target.value)}
                placeholder="28"
              />
            </FormField>
            <FormField label="籍贯">
              <input
                type="text"
                value={data.hometown}
                onChange={(e) => update('hometown', e.target.value)}
                placeholder="广东广州"
              />
            </FormField>
            <FormField label="工作年限">
              <input
                type="text"
                value={data.workYears}
                onChange={(e) => update('workYears', e.target.value)}
                placeholder="3年经验"
              />
            </FormField>
          </>
        )}
        <FormField label="职位 / 头衔">
          <input
            type="text"
            value={data.title}
            onChange={(e) => update('title', e.target.value)}
            placeholder="前端工程师"
          />
        </FormField>
        <FormField label="邮箱">
          <input
            type="email"
            value={data.email}
            onChange={(e) => update('email', e.target.value)}
            placeholder="zhangsan@example.com"
          />
        </FormField>
        <FormField label="电话">
          <input
            type="tel"
            value={data.phone}
            onChange={(e) => update('phone', e.target.value)}
            placeholder="138 0000 0000"
          />
        </FormField>
        <FormField label="所在城市">
          <input
            type="text"
            value={data.location}
            onChange={(e) => update('location', e.target.value)}
            placeholder="北京"
          />
        </FormField>
        {!showExtended && (
          <>
            <FormField label="个人网站">
              <input
                type="url"
                value={data.website}
                onChange={(e) => update('website', e.target.value)}
                placeholder="https://example.com"
              />
            </FormField>
            <FormField label="GitHub">
              <input
                type="text"
                value={data.github}
                onChange={(e) => update('github', e.target.value)}
                placeholder="github.com/username"
              />
            </FormField>
          </>
        )}
      </div>

      {showExtended && (
        <>
          <FormField label="简历副标题" hint="显示在「个人简历」标题下方">
            <input
              type="text"
              value={data.subtitle}
              onChange={(e) => update('subtitle', e.target.value)}
              placeholder="努力超越自己，每天进步一点点"
            />
          </FormField>
          <FormField label="头像">
            <div className="avatar-upload">
              {data.avatar && (
                <img src={data.avatar} alt="头像预览" className="avatar-preview" />
              )}
              <input type="file" accept="image/*" onChange={handleAvatarChange} />
              <label className="checkbox-field">
                <input
                  type="checkbox"
                  checked={data.showAvatar}
                  onChange={(e) => update('showAvatar', e.target.checked)}
                />
                展示照片
              </label>
            </div>
          </FormField>
        </>
      )}

      {!showExtended && (
        <FormField label="个人简介" hint="2-4 句话概括你的背景和优势">
          <textarea
            rows={4}
            value={data.summary}
            onChange={(e) => update('summary', e.target.value)}
            placeholder="5 年前端开发经验，擅长 React 与 TypeScript..."
          />
        </FormField>
      )}
    </div>
  )
}
