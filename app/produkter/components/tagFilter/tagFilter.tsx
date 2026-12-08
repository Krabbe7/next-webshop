import type { PropsTagFilter } from "./types";
export default function TagFilter({
  label,
  value,
  options,
  onChange,
}: PropsTagFilter) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label={label}
    >
      <option value="">Alle {label.toLowerCase()}</option>

      {options.map((name) => (
        <option key={name} value={name}>
          {name}
        </option>
      ))}
    </select>
  );
}
