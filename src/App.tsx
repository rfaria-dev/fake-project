import { useEffect, useMemo, useRef, useState } from 'react';
import type Konva from 'konva';

import './App.css';

import { CanvasStage } from './layout-editor/components/CanvasStage';
import seed from './data/seed.json';

type Seed = {
  items: LayoutItem[];
  workers: Worker[];
};
const seedData = seed as unknown as Seed;
import { PropertiesPanel } from './layout-editor/components/PropertiesPanel';
import { Toolbar } from './layout-editor/components/Toolbar';
import { WorkersPanel } from './layout-editor/components/WorkersPanel';
import { colors } from './layout-editor/theme';
import type { LayoutItem, Worker } from './layout-editor/types';
import { clamp, uid } from './layout-editor/utils';

/* ─────────────────────────────────────────────────────────────
   Component
   ───────────────────────────────────────────────────────────── */

const initialWorkers: Worker[] = [
  {
    id: 'w1',
    name: 'Carlos Silva',
    role: 'Operador de Máquinas',
    status: 'available',
    skills: ['Montagem', 'Operação', 'Manutenção'],
    shift: 'Manhã (06:00 - 14:00)',
    sector: 'Linha A',
    postoId: 'posto1',
    contact: '(11) 98765-4321',
    lastActivity: 'há 5 minutos',
  },
  {
    id: 'w2',
    name: 'Ana Rodrigues',
    role: 'Técnica de Qualidade',
    status: 'busy',
    skills: ['Inspeção', 'Qualidade'],
    shift: 'Manhã (06:00 - 14:00)',
    sector: 'Qualidade',
    postoId: 'posto2',
    currentAssignment: 'Inspeção Posto 2',
    contact: '(11) 91234-5678',
    lastActivity: 'há 2 minutos',
  },
  {
    id: 'w3',
    name: 'João Pereira',
    role: 'Soldador',
    status: 'available',
    skills: ['Soldagem', 'Montagem'],
    shift: 'Tarde (14:00 - 22:00)',
    sector: 'Linha B',
    postoId: 'posto1',
    contact: '(11) 99876-5432',
    lastActivity: 'há 10 minutos',
  },
  {
    id: 'w4',
    name: 'Maria Santos',
    role: 'Supervisora',
    status: 'busy',
    skills: ['Qualidade', 'Logística', 'Operação'],
    shift: 'Manhã (06:00 - 14:00)',
    sector: 'Supervisão',
    postoId: 'posto2',
    currentAssignment: 'Reunião de planejamento',
    contact: '(11) 97654-3210',
    lastActivity: 'há 1 minuto',
  },
  {
    id: 'w5',
    name: 'Pedro Oliveira',
    role: 'Embalador',
    status: 'offline',
    skills: ['Embalagem', 'Logística'],
    shift: 'Noite (22:00 - 06:00)',
    sector: 'Expedição',
    postoId: 'posto1',
    lastActivity: 'há 4 horas',
  },
  {
    id: 'w6',
    name: 'Fernanda Costa',
    role: 'Técnica de Manutenção',
    status: 'available',
    skills: ['Manutenção', 'Operação'],
    shift: 'Manhã (06:00 - 14:00)',
    sector: 'Manutenção',
    postoId: 'posto2',
    contact: '(11) 95432-1098',
    lastActivity: 'há 8 minutos',
  },
  {
    id: 'w7',
    name: 'Ricardo Almeida',
    role: 'Operador de Empilhadeira',
    status: 'busy',
    skills: ['Logística', 'Operação'],
    shift: 'Manhã (06:00 - 14:00)',
    sector: 'Logística',
    postoId: 'posto2',
    currentAssignment: 'Movimentação de materiais',
    contact: '(11) 94321-0987',
    lastActivity: 'há 3 minutos',
  },
];

export default function App() {
  const commitCount = useRef(0);
  useEffect(() => {
    commitCount.current += 1;
    console.log(`[App] Commit #${commitCount.current}`, {
      timestamp: performance.now().toFixed(2),
    });
  });

  const stageRef = useRef<Konva.Stage>(null);
  const trRef = useRef<Konva.Transformer>(null);
  const shapeRefs = useRef<Record<string, Konva.Shape>>({});

  const [stageSize, setStageSize] = useState({ width: 1200, height: 700 });

  const [items, setItems] = useState<LayoutItem[]>(() => {
    const raw = localStorage.getItem('line_layout_konva');
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch {
        /* ignore */
      }
    }
    // fallback to seed file
    return (
      seedData.items ?? [
        {
          id: 'posto1',
          type: 'rect',
          x: 80,
          y: 80,
          width: 90,
          height: 45,
          rotation: 0,
          label: 'Posto 1',
        },
        {
          id: 'posto2',
          type: 'rect',
          x: 400,
          y: 220,
          width: 180,
          height: 90,
          rotation: 0,
          label: 'Posto 2',
        },
        {
          id: 'sensor1',
          type: 'circle',
          x: 750,
          y: 180,
          radius: 35,
          rotation: 0,
          label: 'Sensor',
        },
      ]
    );
  });

  const [workers, setWorkers] = useState<Worker[]>(() => {
    const raw = localStorage.getItem('layout_workers');
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch {
        /* ignore */
      }
    }
    return seedData.workers ?? initialWorkers;
  });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isEditingPosto, setIsEditingPosto] = useState(false);

  // Persist items and workers to localStorage
  useEffect(() => {
    localStorage.setItem('layout_workers', JSON.stringify(workers));
  }, [workers]);

  useEffect(() => {
    localStorage.setItem('line_layout_konva', JSON.stringify(items));
  }, [items]);

  // Ensure seed is persisted to localStorage on first load if missing
  useEffect(() => {
    if (!localStorage.getItem('line_layout_konva')) {
      localStorage.setItem('line_layout_konva', JSON.stringify(seedData.items));
    }
    if (!localStorage.getItem('layout_workers')) {
      localStorage.setItem('layout_workers', JSON.stringify(seedData.workers));
    }
    // run only once on mount
  }, []);

  useEffect(() => {
    const onResize = () => {
      const el = document.getElementById('konva-container');
      if (!el) return;
      setStageSize({ width: el.clientWidth, height: el.clientHeight });
    };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const tr = trRef.current;
    if (!tr) return;
    if (!selectedId) {
      tr.nodes([]);
      tr.getLayer()?.batchDraw();
      return;
    }
    const node = shapeRefs.current[selectedId];
    if (node) {
      tr.nodes([node]);
      tr.getLayer()?.batchDraw();
    }
  }, [selectedId, items]);

  const selectedItem = useMemo(
    () => items.find((i) => i.id === selectedId) || null,
    [items, selectedId],
  );

  const saveLayout = () => {
    localStorage.setItem('line_layout_konva', JSON.stringify(items));
  };

  const loadLayout = () => {
    const raw = localStorage.getItem('line_layout_konva');
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      setItems(Array.isArray(parsed) ? parsed : []);
      setSelectedId(null);
    } catch {
      /* ignore */
    }
  };

  const addRect = () => {
    const id = uid();
    setItems((prev) =>
      prev.concat({
        id,
        type: 'rect',
        x: 120,
        y: 120,
        width: 200,
        height: 90,
        rotation: 0,
        label: `Posto ${prev.filter((p) => p.type === 'rect').length + 1}`,
      }),
    );
    setSelectedId(id);
  };

  const addCircle = () => {
    const id = uid();
    setItems((prev) =>
      prev.concat({
        id,
        type: 'circle',
        x: 200,
        y: 200,
        radius: 40,
        rotation: 0,
        label: 'Sensor',
      }),
    );
    setSelectedId(id);
  };

  const deleteSelected = () => {
    if (!selectedId) return;
    setItems((prev) => prev.filter((i) => i.id !== selectedId));
    setSelectedId(null);
  };

  const updateItem = (id: string, patch: Partial<LayoutItem>) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...patch } : i)));
  };

  // Worker management functions
  const addWorker = (
    postoId: string,
    workerData: Omit<Worker, 'id' | 'postoId' | 'lastActivity'>,
  ) => {
    const newWorker: Worker = {
      ...workerData,
      id: uid(),
      postoId,
      lastActivity: 'agora',
    };
    setWorkers((prev) => [...prev, newWorker]);
  };

  const deleteWorker = (workerId: string) => {
    setWorkers((prev) => prev.filter((w) => w.id !== workerId));
  };

  const updateWorker = (workerId: string, patch: Partial<Worker>) => {
    setWorkers((prev) =>
      prev.map((w) => (w.id === workerId ? { ...w, ...patch } : w)),
    );
  };

  const onStageMouseDown = (e: Konva.KonvaEventObject<MouseEvent>) => {
    const clickedOnEmpty = e.target === e.target.getStage();
    if (clickedOnEmpty) {
      setSelectedId(null);
      setIsEditingPosto(false);
    }
  };

  const onDragMove = (id: string, e: Konva.KonvaEventObject<DragEvent>) => {
    const node = e.target;
    updateItem(id, { x: node.x(), y: node.y() });
  };

  const onTransformEnd = (id: string) => {
    const node = shapeRefs.current[id];
    if (!node) return;
    const item = items.find((i) => i.id === id);
    if (!item) return;

    const scaleX = node.scaleX();
    const scaleY = node.scaleY();
    node.scaleX(1);
    node.scaleY(1);

    if (item.type === 'rect') {
      const newW = clamp((item.width ?? 100) * scaleX, 30, 2000);
      const newH = clamp((item.height ?? 50) * scaleY, 30, 2000);
      updateItem(id, {
        x: node.x(),
        y: node.y(),
        width: newW,
        height: newH,
        rotation: node.rotation(),
      });
    } else if (item.type === 'circle') {
      const newR = clamp(
        (item.radius ?? 40) * Math.max(scaleX, scaleY),
        10,
        1000,
      );
      updateItem(id, {
        x: node.x(),
        y: node.y(),
        radius: newR,
        rotation: node.rotation(),
      });
    }
  };

  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: colors.bg,
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      <Toolbar
        onAddRect={addRect}
        onAddCircle={addCircle}
        onDeleteSelected={deleteSelected}
        onSave={saveLayout}
        onLoad={loadLayout}
        hasSelection={Boolean(selectedId)}
      />

      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        <CanvasStage
          stageSize={stageSize}
          stageRef={stageRef}
          trRef={trRef}
          shapeRefs={shapeRefs}
          items={items}
          selectedId={selectedId}
          onStageMouseDown={onStageMouseDown}
          onSelectId={(id) => {
            setSelectedId(id);
            setIsEditingPosto(false);
          }}
          onDragMove={onDragMove}
          onTransformEnd={onTransformEnd}
        />

        {selectedItem?.type === 'rect' && !isEditingPosto ? (
          <WorkersPanel
            workers={workers.filter((w) => w.postoId === selectedItem.id)}
            postoId={selectedItem.id}
            postoLabel={selectedItem.label}
            onClose={() => setSelectedId(null)}
            onEdit={() => setIsEditingPosto(true)}
            onAddWorker={addWorker}
            onDeleteWorker={deleteWorker}
            onUpdateWorker={updateWorker}
          />
        ) : (
          <PropertiesPanel
            selectedItem={selectedItem}
            onUpdateItem={updateItem}
            onBackToTeam={
              selectedItem?.type === 'rect'
                ? () => setIsEditingPosto(false)
                : undefined
            }
          />
        )}
      </div>
    </div>
  );
}
