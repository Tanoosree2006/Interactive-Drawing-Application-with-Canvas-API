import {
  Circle,
  Download,
  Eraser,
  Minus,
  MousePointer2,
  Paintbrush,
  RotateCcw,
  Save,
  Square,
  Trash2,
} from 'lucide-react';
import ColorPicker from './ColorPicker.jsx';
import ToolButton from './ToolButton.jsx';

const tools = [
  { key: 'pen', label: 'Pen', icon: Paintbrush, testId: 'tool-pen' },
  { key: 'eraser', label: 'Eraser', icon: Eraser, testId: 'tool-eraser' },
  { key: 'line', label: 'Line', icon: Minus, testId: 'tool-line' },
  {
    key: 'rectangle',
    label: 'Rectangle',
    icon: Square,
    testId: 'tool-rectangle',
  },
  { key: 'circle', label: 'Circle', icon: Circle, testId: 'tool-circle' },
];

export default function Toolbar({
  tool,
  color,
  brushSize,
  onToolChange,
  onColorChange,
  onBrushSizeChange,
  onClear,
  onUndo,
  onSave,
  onExport,
}) {
  return (
    <aside className="rounded-lg border border-slate-200 bg-white p-4 shadow-panel">
      <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
        <MousePointer2 size={18} className="text-blue-700" aria-hidden="true" />
        <h2 className="text-base font-bold">Tools</h2>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-1">
        {tools.map((item) => (
          <ToolButton
            key={item.key}
            id={item.testId}
            label={item.label}
            icon={item.icon}
            active={tool === item.key}
            onClick={() => onToolChange(item.key)}
          />
        ))}
      </div>

      <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
        <ColorPicker color={color} onColorChange={onColorChange} />

        <label className="block rounded-md border border-slate-200 bg-white px-3 py-3">
          <span className="flex items-center justify-between text-sm font-semibold text-slate-700">
            Brush size
            <span className="text-blue-700">{brushSize}px</span>
          </span>
          <input
            data-testid="brush-size-slider"
            type="range"
            min="1"
            max="48"
            value={brushSize}
            onChange={(event) => onBrushSizeChange(Number(event.target.value))}
            className="mt-3 w-full accent-blue-700"
            aria-label="Brush size"
          />
        </label>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4">
        <ActionButton testId="undo-button" label="Undo" icon={RotateCcw} onClick={onUndo} />
        <ActionButton testId="clear-canvas-button" label="Clear" icon={Trash2} onClick={onClear} />
        <ActionButton testId="save-storage-button" label="Save" icon={Save} onClick={onSave} />
        <ActionButton
          testId="export-png-button"
          label="Export"
          icon={Download}
          onClick={onExport}
        />
      </div>
    </aside>
  );
}

function ActionButton({ testId, label, icon: Icon, onClick }) {
  return (
    <button
      type="button"
      data-testid={testId}
      onClick={onClick}
      className="flex items-center justify-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800"
    >
      <Icon size={16} aria-hidden="true" />
      {label}
    </button>
  );
}
