import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react';

const MAX_HISTORY = 40;

const Canvas = forwardRef(function Canvas({ tool, color, brushSize }, ref) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const drawingRef = useRef(false);
  const startPointRef = useRef({ x: 0, y: 0 });
  const previewRef = useRef(null);
  const historyRef = useRef([]);
  const currentToolRef = useRef(tool);
  const currentColorRef = useRef(color);
  const currentBrushSizeRef = useRef(brushSize);

  useEffect(() => {
    currentToolRef.current = tool;
    currentColorRef.current = color;
    currentBrushSizeRef.current = brushSize;
  }, [tool, color, brushSize]);

  const getContext = useCallback(() => {
    const canvas = canvasRef.current;
    return canvas?.getContext('2d') ?? null;
  }, []);

  const fillCanvasWhite = useCallback(() => {
    const canvas = canvasRef.current;
    const context = getContext();
    if (!canvas || !context) return;

    context.save();
    context.globalCompositeOperation = 'source-over';
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.restore();
  }, [getContext]);

  const saveHistory = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    historyRef.current = [...historyRef.current, canvas.toDataURL('image/png')].slice(
      -MAX_HISTORY,
    );
  }, []);

  const redrawImage = useCallback((dataUrl, onDraw) => {
    const canvas = canvasRef.current;
    const context = getContext();
    if (!canvas || !context) return;

    const image = new Image();
    image.onload = () => {
      context.clearRect(0, 0, canvas.width, canvas.height);
      fillCanvasWhite();
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      onDraw?.();
    };
    image.src = dataUrl;
  }, [fillCanvasWhite, getContext]);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const previousImage = canvas.toDataURL('image/png');
    const rect = container.getBoundingClientRect();
    const pixelRatio = window.devicePixelRatio || 1;
    const width = Math.max(320, Math.floor(rect.width));
    const height = Math.max(360, Math.floor(Math.min(window.innerHeight * 0.68, 680)));

    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    canvas.width = Math.floor(width * pixelRatio);
    canvas.height = Math.floor(height * pixelRatio);

    const context = getContext();
    if (!context) return;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    fillCanvasWhite();

    if (previousImage && previousImage !== 'data:,') {
      const image = new Image();
      image.onload = () => {
        context.drawImage(image, 0, 0, width, height);
      };
      image.src = previousImage;
    } else {
      saveHistory();
    }
  }, [fillCanvasWhite, getContext, saveHistory]);

  useEffect(() => {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [resizeCanvas]);

  const getPoint = useCallback((event) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const source = event.touches?.[0] ?? event.changedTouches?.[0] ?? event;

    return {
      x: source.clientX - rect.left,
      y: source.clientY - rect.top,
    };
  }, []);

  const applyStrokeStyle = useCallback((context) => {
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.lineWidth = currentBrushSizeRef.current;
    context.strokeStyle =
      currentToolRef.current === 'eraser' ? '#ffffff' : currentColorRef.current;
  }, []);

  const drawShape = useCallback((context, start, end) => {
    const width = end.x - start.x;
    const height = end.y - start.y;
    applyStrokeStyle(context);

    context.beginPath();
    if (currentToolRef.current === 'line') {
      context.moveTo(start.x, start.y);
      context.lineTo(end.x, end.y);
    }

    if (currentToolRef.current === 'rectangle') {
      context.rect(start.x, start.y, width, height);
    }

    if (currentToolRef.current === 'circle') {
      const radius = Math.hypot(width, height);
      context.arc(start.x, start.y, radius, 0, Math.PI * 2);
    }

    context.stroke();
  }, [applyStrokeStyle]);

  const handlePointerStart = useCallback((event) => {
    event.preventDefault();
    const context = getContext();
    const canvas = canvasRef.current;
    if (!context || !canvas) return;

    const point = getPoint(event);
    drawingRef.current = true;
    startPointRef.current = point;
    previewRef.current = canvas.toDataURL('image/png');
    applyStrokeStyle(context);

    if (currentToolRef.current === 'pen' || currentToolRef.current === 'eraser') {
      context.beginPath();
      context.moveTo(point.x, point.y);
    }
  }, [applyStrokeStyle, getContext, getPoint]);

  const handlePointerMove = useCallback((event) => {
    if (!drawingRef.current) return;
    event.preventDefault();

    const context = getContext();
    if (!context) return;

    const point = getPoint(event);
    const activeTool = currentToolRef.current;

    if (activeTool === 'pen' || activeTool === 'eraser') {
      applyStrokeStyle(context);
      context.lineTo(point.x, point.y);
      context.stroke();
      return;
    }

    const image = new Image();
    image.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      context.clearRect(0, 0, canvas.width, canvas.height);
      fillCanvasWhite();
      context.drawImage(image, 0, 0, canvas.clientWidth, canvas.clientHeight);
      drawShape(context, startPointRef.current, point);
    };
    image.src = previewRef.current;
  }, [applyStrokeStyle, drawShape, fillCanvasWhite, getContext, getPoint]);

  const handlePointerEnd = useCallback((event) => {
    if (!drawingRef.current) return;
    event.preventDefault();

    const context = getContext();
    if (!context) return;

    const point = getPoint(event);
    const activeTool = currentToolRef.current;

    if (activeTool !== 'pen' && activeTool !== 'eraser') {
      const image = new Image();
      image.onload = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        context.clearRect(0, 0, canvas.width, canvas.height);
        fillCanvasWhite();
        context.drawImage(image, 0, 0, canvas.clientWidth, canvas.clientHeight);
        drawShape(context, startPointRef.current, point);
        saveHistory();
      };
      image.src = previewRef.current;
    } else {
      context.closePath();
      saveHistory();
    }

    drawingRef.current = false;
  }, [drawShape, fillCanvasWhite, getContext, getPoint, saveHistory]);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const context = getContext();
    if (!canvas || !context) return;

    context.clearRect(0, 0, canvas.width, canvas.height);
    fillCanvasWhite();
    saveHistory();
  }, [fillCanvasWhite, getContext, saveHistory]);

  const undo = useCallback(() => {
    if (historyRef.current.length <= 1) {
      clearCanvas();
      return;
    }

    historyRef.current = historyRef.current.slice(0, -1);
    redrawImage(historyRef.current[historyRef.current.length - 1]);
  }, [clearCanvas, redrawImage]);

  const loadImage = useCallback((dataUrl) => {
    redrawImage(dataUrl, saveHistory);
  }, [redrawImage, saveHistory]);

  const getDataURL = useCallback(() => {
    return canvasRef.current?.toDataURL('image/png') ?? '';
  }, []);

  useImperativeHandle(ref, () => ({
    clearCanvas,
    undo,
    loadImage,
    getDataURL,
  }));

  useEffect(() => {
    window.getCanvasDataURL = getDataURL;
    return () => {
      delete window.getCanvasDataURL;
    };
  }, [getDataURL]);

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-3 shadow-panel">
      <div
        ref={containerRef}
        className="overflow-hidden rounded-md border border-slate-200 bg-white"
      >
        <canvas
          ref={canvasRef}
          data-testid="drawing-canvas"
          className="block w-full cursor-crosshair"
          onMouseDown={handlePointerStart}
          onMouseMove={handlePointerMove}
          onMouseUp={handlePointerEnd}
          onMouseLeave={handlePointerEnd}
          onTouchStart={handlePointerStart}
          onTouchMove={handlePointerMove}
          onTouchEnd={handlePointerEnd}
        />
      </div>
    </section>
  );
});

export default Canvas;
