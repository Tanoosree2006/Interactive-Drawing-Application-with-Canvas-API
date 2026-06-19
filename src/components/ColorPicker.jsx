export default function ColorPicker({ color, onColorChange }) {
  return (
    <label className="flex items-center justify-between gap-3 rounded-md border border-slate-200 bg-white px-3 py-2">
      <span className="text-sm font-semibold text-slate-700">Color</span>
      <input
        data-testid="color-picker"
        type="color"
        value={color}
        onChange={(event) => onColorChange(event.target.value)}
        className="h-9 w-12 cursor-pointer rounded border-0 bg-transparent p-0"
        aria-label="Drawing color"
      />
    </label>
  );
}
