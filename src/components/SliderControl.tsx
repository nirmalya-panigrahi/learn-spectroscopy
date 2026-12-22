interface SliderControlProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  displayValue?: string;
  accentColor?: string;
  onChange: (value: number) => void;
}

export function SliderControl({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  displayValue,
  accentColor = '#0D7A72',
  onChange,
}: SliderControlProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-slate-700">
          {label}
        </label>
        <span className="font-mono text-sm tabular-nums text-slate-900 whitespace-nowrap shrink-0">
          {displayValue ?? value}
          {unit ? <span className="text-xs text-slate-500 ml-1">{unit}</span> : null}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="prism-slider"
        style={{ ['--slider-accent' as string]: accentColor }}
      />
      <div className="flex justify-between text-[11px] font-mono tabular-nums text-slate-400">
        <span>
          {min}
          {unit ? ` ${unit}` : ''}
        </span>
        <span>
          {max}
          {unit ? ` ${unit}` : ''}
        </span>
      </div>
    </div>
  );
}
