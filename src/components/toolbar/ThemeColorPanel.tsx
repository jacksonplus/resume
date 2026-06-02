import { COLOR_PRESETS } from '../../templates/registry'

interface Props {
  themeColor: string
  onChange: (color: string) => void
}

export function ThemeColorPanel({ themeColor, onChange }: Props) {
  return (
    <div className="toolbar-panel toolbar-panel-theme">
      <div className="toolbar-theme-section">
        <span className="toolbar-theme-label">推荐皮肤</span>
        <div className="toolbar-color-grid">
          {COLOR_PRESETS.map((color) => (
            <button
              key={color}
              type="button"
              className={`toolbar-color-swatch ${themeColor === color ? 'active' : ''}`}
              style={{ background: color }}
              onClick={() => onChange(color)}
              title={color}
            />
          ))}
        </div>
      </div>
      <div className="toolbar-theme-section">
        <span className="toolbar-theme-label">自定义颜色</span>
        <label className="toolbar-custom-color">
          <input
            type="color"
            value={themeColor}
            onChange={(e) => onChange(e.target.value)}
          />
        </label>
      </div>
    </div>
  )
}
