export default function Gallery({ drawings, onLoadDrawing }) {
  return (
    <section
      data-testid="gallery-container"
      className="rounded-lg border border-slate-200 bg-white p-4 shadow-panel"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-base font-bold">Saved Gallery</h2>
          <p className="text-sm text-slate-600">
            Drawings are stored in this browser with local storage.
          </p>
        </div>
        <span className="text-sm font-semibold text-blue-700">
          {drawings.length} saved
        </span>
      </div>

      {drawings.length === 0 ? (
        <div className="mt-4 rounded-md border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
          Your saved drawings will appear here.
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {drawings.map((drawing, index) => (
            <button
              key={drawing.id}
              type="button"
              data-testid={`gallery-item-${index}`}
              onClick={() => onLoadDrawing(drawing.dataUrl)}
              className="group overflow-hidden rounded-md border border-slate-200 bg-slate-50 text-left transition hover:border-blue-400 hover:shadow-md"
            >
              <img
                src={drawing.dataUrl}
                alt={`Saved drawing ${index + 1}`}
                className="aspect-[4/3] w-full bg-white object-contain"
              />
              <span className="block truncate px-3 py-2 text-xs font-semibold text-slate-600 group-hover:text-blue-800">
                {new Date(drawing.createdAt).toLocaleString()}
              </span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
