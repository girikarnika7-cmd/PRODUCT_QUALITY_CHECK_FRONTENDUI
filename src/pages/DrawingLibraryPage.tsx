import { useMemo, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Plus, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SPRING_TRANSITION } from '../lib/motion';
import type { DrawingAsset, PartShapeClass } from '../types/inspection';

function DrawingPreviewSvg({
  variant,
  sizeMm,
  tolMm,
}: {
  variant: DrawingAsset['previewVariant'];
  sizeMm: number;
  tolMm: number;
}) {
  return (
    <div className="relative h-32 bg-[#17232D] rounded-lg border border-[#2D3E4C] overflow-hidden">
      <div className="absolute inset-0 precision-grid-dark opacity-75 pointer-events-none" />
      <svg viewBox="0 0 200 120" className="w-full h-full relative z-10">
        {/* Corner blueprint datum ticks & center crosshairs */}
        <line x1="20" y1="60" x2="180" y2="60" stroke="#35D0BE" strokeWidth="0.7" strokeDasharray="6 3" opacity="0.4" />
        <line x1="100" y1="10" x2="100" y2="110" stroke="#35D0BE" strokeWidth="0.7" strokeDasharray="6 3" opacity="0.4" />

        {variant === 'flange' && (
          <g stroke="#35D0BE" fill="none" strokeWidth="1.4">
            <circle cx="100" cy="60" r="42" />
            <circle cx="100" cy="60" r="36" stroke="#8495A5" strokeWidth="0.8" />
            <circle cx="100" cy="60" r="28" strokeDasharray="3 3" opacity="0.7" />
            <circle cx="100" cy="60" r="14" strokeWidth="1.6" />
            <rect x="97" y="72" width="6" height="4" stroke="#B8C2CC" strokeWidth="1" />
            {[0, 60, 120, 180, 240, 300].map((d) => (
              <circle
                key={d}
                cx={100 + Math.cos((d * Math.PI) / 180) * 28}
                cy={60 + Math.sin((d * Math.PI) / 180) * 28}
                r="4.5"
              />
            ))}
          </g>
        )}
        {variant === 'bracket' && (
          <g stroke="#35D0BE" fill="none" strokeWidth="1.4">
            <rect x="38" y="22" width="124" height="76" rx="4" />
            <rect x="44" y="28" width="112" height="64" rx="2" stroke="#8495A5" strokeWidth="0.8" />
            <rect x="82" y="42" width="36" height="36" rx="2" strokeWidth="1.6" />
            <circle cx="54" cy="36" r="4" />
            <circle cx="146" cy="36" r="4" />
            <circle cx="54" cy="84" r="4" />
            <circle cx="146" cy="84" r="4" />
          </g>
        )}
        {variant === 'housing' && (
          <g stroke="#35D0BE" fill="none" strokeWidth="1.4">
            <circle cx="100" cy="60" r="40" />
            <circle cx="100" cy="60" r="24" strokeDasharray="4 3" />
            <circle cx="100" cy="60" r="14" strokeWidth="1.6" />
            {[0, 90, 180, 270].map((d) => (
              <circle
                key={d}
                cx={100 + Math.cos((d * Math.PI) / 180) * 30}
                cy={60 + Math.sin((d * Math.PI) / 180) * 30}
                r="4.2"
              />
            ))}
          </g>
        )}
        {variant === 'plate' && (
          <g stroke="#35D0BE" fill="none" strokeWidth="1.4">
            <polygon points="55,22 145,22 162,60 145,98 55,98 38,60" />
            <circle cx="100" cy="60" r="16" strokeWidth="1.6" />
            <circle cx="64" cy="60" r="5" />
            <circle cx="136" cy="60" r="5" />
          </g>
        )}

        {/* Blueprint dimension readout */}
        <text x="10" y="16" fill="#35D0BE" fontSize="8" fontFamily="JetBrains Mono, monospace">
          SPAN {sizeMm.toFixed(0)} mm
        </text>
        <text x="190" y="112" textAnchor="end" fill="#8495A5" fontSize="8" fontFamily="JetBrains Mono, monospace">
          TOL ±{tolMm.toFixed(2)} mm
        </text>
      </svg>
    </div>
  );
}

export function DrawingLibraryPage() {
  const { t, drawings, addDrawing, setPendingInspection } = useApp();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [shapeFilter, setShapeFilter] = useState<'all' | PartShapeClass>('all');
  const [selectedId, setSelectedId] = useState<string>(drawings[0]?.id ?? '');
  const [showAddForm, setShowAddForm] = useState(false);

  const [newName, setNewName] = useState('');
  const [newCode, setNewCode] = useState('');
  const [newShape, setNewShape] = useState<PartShapeClass>('round');
  const [newTol, setNewTol] = useState('0.15');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return drawings.filter((d) => {
      if (shapeFilter !== 'all' && d.partType !== shapeFilter) return false;
      if (
        q &&
        !d.name.toLowerCase().includes(q) &&
        !d.code.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [drawings, search, shapeFilter]);

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newCode.trim()) return;
    const item: DrawingAsset = {
      id: `drw-local-${Date.now()}`,
      code: newCode.trim().toUpperCase(),
      name: newName.trim(),
      partType: newShape,
      material: 'Local Demo File',
      featureCount: 6,
      defaultTolMm: Number(newTol) || 0.15,
      addedDate: '2026-11-27',
      outerDiameterOrSizeMm: 120,
      previewVariant: newShape === 'round' ? 'flange' : 'bracket',
    };
    addDrawing(item);
    setSelectedId(item.id);
    setNewName('');
    setNewCode('');
    setShowAddForm(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SPRING_TRANSITION}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-[#087E8B] font-semibold">
            LOCAL DEMO LIBRARY · NOT PERSISTED TO BACKEND
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17232D] mt-1">
            {t.inspection.libraryTitle}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setShowAddForm((s) => !s)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875] whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Local Drawing (Demo)</span>
        </button>
      </div>

      {showAddForm && (
        <form
          onSubmit={handleAdd}
          className="p-5 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
        >
          <div>
            <label className="block text-xs font-medium text-[#17232D] mb-1">
              Drawing Code
            </label>
            <input
              type="text"
              required
              value={newCode}
              onChange={(e) => setNewCode(e.target.value)}
              placeholder="DWG-NEW-101"
              className="w-full px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-xs text-[#17232D]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#17232D] mb-1">
              Part Name
            </label>
            <input
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Drive Shaft Collar"
              className="w-full px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-xs text-[#17232D]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#17232D] mb-1">
              Outline Shape
            </label>
            <select
              value={newShape}
              onChange={(e) => setNewShape(e.target.value as PartShapeClass)}
              className="w-full px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-xs text-[#17232D]"
            >
              <option value="round">Round</option>
              <option value="rectangular">Rectangular</option>
              <option value="polygon">Polygon</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#17232D] mb-1">
              Default Tol (±mm)
            </label>
            <input
              type="number"
              step="0.05"
              value={newTol}
              onChange={(e) => setNewTol(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#E9EFF2] text-xs text-[#17232D]"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 py-2 px-3 rounded-lg bg-[#087E8B] text-white text-xs font-semibold hover:bg-[#066875]"
            >
              Add
            </button>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="py-2 px-3 rounded-lg border border-[#DCE3E8] text-xs font-medium text-[#455563]"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Search & Shape Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[#647586] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search drawing code or part name..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#DCE3E8] bg-[#FFFFFF] text-xs text-[#17232D]"
          />
        </div>

        <div className="inline-flex p-1 rounded-lg bg-[#E9EFF2] border border-[#DCE3E8]">
          {(['all', 'round', 'rectangular', 'polygon'] as const).map((shp) => (
            <button
              key={shp}
              type="button"
              onClick={() => setShapeFilter(shp)}
              className={`px-3 py-1 rounded-md text-xs font-medium capitalize transition-colors ${
                shapeFilter === shp
                  ? 'bg-white text-[#17232D] shadow-sm'
                  : 'text-[#455563]'
              }`}
            >
              {shp}
            </button>
          ))}
        </div>
      </div>

      {/* Drawing Cards Grid */}
      {filtered.length === 0 ? (
        <div className="p-10 rounded-xl bg-[#FFFFFF] border border-[#DCE3E8] text-center space-y-2">
          <div className="text-sm font-semibold text-[#17232D]">
            No matching engineering drawings
          </div>
          <p className="text-xs text-[#647586]">
            Clear your search filter or add a local demo drawing above.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((drw) => {
            const isSelected = drw.id === selectedId;
            return (
              <div
                key={drw.id}
                onClick={() => setSelectedId(drw.id)}
                className={`p-4 rounded-xl bg-[#FFFFFF] border transition-colors cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#087E8B] ring-1 ring-[#087E8B]/20'
                    : 'border-[#DCE3E8] hover:border-[#8495A5]'
                }`}
              >
                <div className="space-y-3">
                  <DrawingPreviewSvg
                    variant={drw.previewVariant}
                    sizeMm={drw.outerDiameterOrSizeMm}
                    tolMm={drw.defaultTolMm}
                  />
                  <div>
                    <div className="text-xs font-mono font-semibold text-[#087E8B]">
                      {drw.code}
                    </div>
                    <h2 className="text-sm font-semibold text-[#17232D] mt-0.5">
                      {drw.name}
                    </h2>
                    <div className="text-[11px] text-[#647586] mt-1">
                      {drw.partType} · {drw.featureCount} features · ±
                      {drw.defaultTolMm.toFixed(2)} mm
                    </div>
                    <div className="text-[11px] text-[#647586] mt-0.5">
                      Added {drw.addedDate} (Demo)
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPendingInspection((prev) => ({
                      ...prev,
                      mode: 'drawing-based',
                      selectedDrawingId: drw.id,
                      drawingFileName: drw.code,
                    }));
                    navigate('/app/new');
                  }}
                  className="mt-4 w-full py-2 px-3 rounded-lg border border-[#DCE3E8] bg-[#F2F5F7] text-xs font-semibold text-[#17232D] hover:bg-[#E9EFF2] transition-colors"
                >
                  Use for Inspection
                </button>
              </div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
