import React, { useEffect, useMemo, useRef, useState } from 'react';

type Tool = 'select' | 'freehand' | 'line' | 'rectangle' | 'ellipse';

interface Point {
  x: number;
  y: number;
}

interface ShapeBase {
  id: string;
  tool: Exclude<Tool, 'select'>;
  color: string;
  strokeWidth: number;
}

interface FreehandShape extends ShapeBase {
  tool: 'freehand';
  points: Point[];
}

interface StraightShape extends ShapeBase {
  tool: 'line' | 'rectangle' | 'ellipse';
  start: Point;
  end: Point;
}

type Shape = FreehandShape | StraightShape;

const toolbarTools: { id: Tool; label: string; icon: string }[] = [
  { id: 'select', label: 'Selecionar', icon: '🖱️' },
  { id: 'freehand', label: 'Livre', icon: '✏️' },
  { id: 'line', label: 'Linha', icon: '／' },
  { id: 'rectangle', label: 'Retângulo', icon: '▭' },
  { id: 'ellipse', label: 'Elipse', icon: '◯' },
];

const randomOffset = (seed: number, intensity = 1.1) => Math.sin(seed * 999) * intensity;

const drawRoughLine = (
  ctx: CanvasRenderingContext2D,
  start: Point,
  end: Point,
  seed = 0,
) => {
  const p1 = { x: start.x + randomOffset(seed + 0.1), y: start.y + randomOffset(seed + 0.2) };
  const p2 = { x: end.x + randomOffset(seed + 0.3), y: end.y + randomOffset(seed + 0.4) };
  const p3 = { x: start.x + randomOffset(seed + 0.6), y: start.y + randomOffset(seed + 0.7) };
  const p4 = { x: end.x + randomOffset(seed + 0.8), y: end.y + randomOffset(seed + 0.9) };

  ctx.beginPath();
  ctx.moveTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.stroke();

  ctx.globalAlpha = 0.65;
  ctx.beginPath();
  ctx.moveTo(p3.x, p3.y);
  ctx.lineTo(p4.x, p4.y);
  ctx.stroke();
  ctx.globalAlpha = 1;
};

const drawShape = (ctx: CanvasRenderingContext2D, shape: Shape) => {
  ctx.strokeStyle = shape.color;
  ctx.lineWidth = shape.strokeWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (shape.tool === 'freehand') {
    if (shape.points.length < 2) return;
    for (let i = 1; i < shape.points.length; i++) {
      drawRoughLine(ctx, shape.points[i - 1], shape.points[i], i);
    }
    return;
  }

  const width = shape.end.x - shape.start.x;
  const height = shape.end.y - shape.start.y;

  if (shape.tool === 'line') {
    drawRoughLine(ctx, shape.start, shape.end, 1.2);
    return;
  }

  if (shape.tool === 'rectangle') {
    const x = shape.start.x;
    const y = shape.start.y;
    const w = width;
    const h = height;
    drawRoughLine(ctx, { x, y }, { x: x + w, y }, 2.1);
    drawRoughLine(ctx, { x: x + w, y }, { x: x + w, y: y + h }, 2.2);
    drawRoughLine(ctx, { x: x + w, y: y + h }, { x, y: y + h }, 2.3);
    drawRoughLine(ctx, { x, y: y + h }, { x, y }, 2.4);
    return;
  }

  const centerX = shape.start.x + width / 2;
  const centerY = shape.start.y + height / 2;
  const radiusX = Math.abs(width / 2);
  const radiusY = Math.abs(height / 2);

  ctx.beginPath();
  ctx.ellipse(centerX + 0.8, centerY + 0.4, radiusX, radiusY, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 0.6;
  ctx.beginPath();
  ctx.ellipse(centerX - 0.6, centerY - 0.5, radiusX, radiusY, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;
};

const App: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tool, setTool] = useState<Tool>('rectangle');
  const [color, setColor] = useState('#1e1e1e');
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [isDrawing, setIsDrawing] = useState(false);
  const [shapes, setShapes] = useState<Shape[]>([]);
  const [preview, setPreview] = useState<Shape | null>(null);

  const canvasSize = useMemo(() => ({ width: 1500, height: 900 }), []);

  const getPoint = (event: React.PointerEvent<HTMLCanvasElement>): Point => {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const startShape = (point: Point): Shape | null => {
    if (tool === 'select') return null;
    const id = crypto.randomUUID();
    if (tool === 'freehand') {
      return { id, tool, color, strokeWidth, points: [point] };
    }
    return { id, tool, color, strokeWidth, start: point, end: point };
  };

  const updateShape = (shape: Shape, point: Point): Shape => {
    if (shape.tool === 'freehand') return { ...shape, points: [...shape.points, point] };
    return { ...shape, end: point };
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const nextShape = startShape(getPoint(event));
    if (!nextShape) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setPreview(nextShape);
    setIsDrawing(true);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !preview) return;
    setPreview(updateShape(preview, getPoint(event)));
  };

  const handlePointerUp = () => {
    if (!preview) return;
    setShapes((current) => [...current, preview]);
    setPreview(null);
    setIsDrawing(false);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#ece7dd';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 24) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    shapes.forEach((shape) => drawShape(ctx, shape));
    if (preview) drawShape(ctx, preview);
  }, [shapes, preview]);

  const undo = () => setShapes((current) => current.slice(0, -1));
  const clearAll = () => {
    setShapes([]);
    setPreview(null);
  };

  return (
    <div className="min-h-screen bg-[#f5f2ea] text-slate-900 p-4">
      <div className="max-w-[1600px] mx-auto space-y-4">
        <header className="text-center">
          <h1 className="text-3xl font-black">SketchBoard — visual Excalidraw</h1>
          <p className="text-slate-600 text-sm">Interface inspirada, com traço propositalmente imperfeito e grade no fundo.</p>
        </header>

        <div className="flex justify-center">
          <div className="bg-white/90 backdrop-blur-sm border border-slate-300 shadow-sm rounded-2xl p-2 flex flex-wrap gap-2">
            {toolbarTools.map((item) => (
              <button
                key={item.id}
                onClick={() => setTool(item.id)}
                className={`px-3 py-2 rounded-xl text-sm border font-semibold ${
                  tool === item.id
                    ? 'bg-[#6965db] text-white border-[#6965db]'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
                title={item.label}
              >
                <span className="mr-1">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-4">
          <aside className="bg-white border border-slate-300 rounded-2xl p-4 h-fit space-y-4 shadow-sm">
            <h2 className="font-bold">Propriedades</h2>
            <label className="block text-sm font-semibold">
              Cor
              <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="mt-2 w-full h-10 rounded-md border border-slate-200" />
            </label>
            <label className="block text-sm font-semibold">
              Espessura: {strokeWidth}px
              <input type="range" min={1} max={8} value={strokeWidth} onChange={(e) => setStrokeWidth(Number(e.target.value))} className="mt-2 w-full" />
            </label>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button onClick={undo} className="px-3 py-2 rounded-lg border border-slate-300 text-sm font-semibold hover:bg-slate-100">Desfazer</button>
              <button onClick={clearAll} className="px-3 py-2 rounded-lg border border-red-200 text-red-700 text-sm font-semibold hover:bg-red-50">Limpar</button>
            </div>
          </aside>

          <section className="bg-white border border-slate-300 rounded-2xl p-3 shadow-sm overflow-auto">
            <canvas
              ref={canvasRef}
              width={canvasSize.width}
              height={canvasSize.height}
              className="touch-none cursor-crosshair rounded-xl border border-[#e7e1d5]"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
            />
          </section>
        </div>
      </div>
    </div>
  );
};

export default App;
