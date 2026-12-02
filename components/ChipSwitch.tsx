"use client";

export function ChipSwitch({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: readonly { id: string; label: string }[];
  onChange: (id: string) => void;
}) {
  return (
    <div className="chip-switch" role="radiogroup" aria-label={label}>
      {options.map((item) => (
        <button
          key={item.id}
          type="button"
          role="radio"
          className="pressable"
          aria-checked={value === item.id}
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
