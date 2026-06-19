import { useCallback, useEffect, useRef, useState } from 'react';
import Canvas from './components/Canvas.jsx';
import Gallery from './components/Gallery.jsx';
import Toolbar from './components/Toolbar.jsx';

const STORAGE_KEY = 'interactive-drawing-gallery';

export default function App() {
  const canvasApiRef = useRef(null);
  const [tool, setTool] = useState('pen');
  const [color, setColor] = useState('#1d4ed8');
  const [brushSize, setBrushSize] = useState(8);
  const [savedDrawings, setSavedDrawings] = useState([]);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return;

    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        setSavedDrawings(parsed);
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedDrawings));
  }, [savedDrawings]);

  const handleClear = useCallback(() => {
    canvasApiRef.current?.clearCanvas();
  }, []);

  const handleUndo = useCallback(() => {
    canvasApiRef.current?.undo();
  }, []);

  const handleSave = useCallback(() => {
    const dataUrl = canvasApiRef.current?.getDataURL();
    if (!dataUrl) return;

    setSavedDrawings((items) => [
      {
        id: crypto.randomUUID?.() ?? `${Date.now()}`,
        dataUrl,
        createdAt: new Date().toISOString(),
      },
      ...items,
    ]);
  }, []);

  const handleLoadDrawing = useCallback((dataUrl) => {
    canvasApiRef.current?.loadImage(dataUrl);
  }, []);

  const handleExport = useCallback(() => {
    const dataUrl = canvasApiRef.current?.getDataURL();
    if (!dataUrl) return;

    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `drawing-${new Date().toISOString().slice(0, 10)}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }, []);

  return (
    <main className="min-h-screen bg-[#f6f7fb] px-4 py-5 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5">
        <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
              Canvas Studio
            </p>
            <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
              Interactive Drawing Application
            </h1>
          </div>
          <p className="max-w-xl text-sm text-slate-600">
            Draw with pen, eraser, lines, rectangles, and circles. Save work
            locally or export it as a PNG.
          </p>
        </header>

        <section className="grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
          <Toolbar
            tool={tool}
            color={color}
            brushSize={brushSize}
            onToolChange={setTool}
            onColorChange={setColor}
            onBrushSizeChange={setBrushSize}
            onClear={handleClear}
            onUndo={handleUndo}
            onSave={handleSave}
            onExport={handleExport}
          />

          <Canvas
            ref={canvasApiRef}
            tool={tool}
            color={color}
            brushSize={brushSize}
          />
        </section>

        <Gallery drawings={savedDrawings} onLoadDrawing={handleLoadDrawing} />
      </div>
    </main>
  );
}
