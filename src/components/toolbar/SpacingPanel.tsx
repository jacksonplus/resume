import type { ResumeSettings } from '../../types/resume'
import { SPACING_DEFAULTS } from '../../utils/resumeStyle'

interface Props {
  settings: ResumeSettings
  onChange: (patch: Partial<ResumeSettings>) => void
}

function SliderRow({
  label,
  value,
  min,
  max,
  step,
  displayValue,
  onChange,
  onReset,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  displayValue: string
  onChange: (v: number) => void
  onReset: () => void
}) {
  return (
    <div className="toolbar-panel-row">
      <div className="toolbar-panel-row-head">
        <span className="toolbar-panel-label">{label}</span>
        <div className="toolbar-panel-value-wrap">
          <span className="toolbar-panel-value">{displayValue}</span>
          <button type="button" className="toolbar-reset-btn" onClick={onReset}>
            重置
          </button>
        </div>
      </div>
      <div className="toolbar-panel-slider-wrap">
        <input
          type="range"
          className="toolbar-slider"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
        />
      </div>
    </div>
  )
}

export function SpacingPanel({ settings, onChange }: Props) {
  return (
    <div className="toolbar-panel toolbar-panel-spacing">
      <SliderRow
        label="模块上下间距："
        value={settings.moduleGap}
        min={5}
        max={50}
        step={1}
        displayValue={String(settings.moduleGap)}
        onChange={(v) => onChange({ moduleGap: v })}
        onReset={() => onChange({ moduleGap: SPACING_DEFAULTS.moduleGap })}
      />
      <SliderRow
        label="行间距："
        value={settings.lineHeight}
        min={0.3}
        max={1.5}
        step={0.05}
        displayValue={settings.lineHeight.toFixed(2)}
        onChange={(v) => onChange({ lineHeight: v })}
        onReset={() => onChange({ lineHeight: SPACING_DEFAULTS.lineHeight })}
      />
      <SliderRow
        label="页面边距："
        value={settings.pagePadding}
        min={10}
        max={60}
        step={1}
        displayValue={String(settings.pagePadding)}
        onChange={(v) => onChange({ pagePadding: v })}
        onReset={() => onChange({ pagePadding: SPACING_DEFAULTS.pagePadding })}
      />
    </div>
  )
}
