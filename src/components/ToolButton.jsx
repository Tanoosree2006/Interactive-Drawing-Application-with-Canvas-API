export default function ToolButton({ id, label, icon: Icon, active, onClick }) {
  return (
    <button
      type="button"
      data-testid={id}
      aria-pressed={active}
      title={label}
      onClick={onClick}
      className={`flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-semibold transition ${
        active
          ? 'border-blue-700 bg-blue-700 text-white shadow-sm'
          : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50'
      }`}
    >
      <Icon size={17} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
