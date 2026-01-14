import { useState } from 'react';
import { buttonBase, colors, inputStyle } from '../theme';
import type { Worker } from '../types';

const statusColors = {
  available: colors.success,
  busy: '#f59e0b',
  offline: colors.danger,
};

const statusLabels = {
  available: 'Disponível',
  busy: 'Ocupado',
  offline: 'Offline',
};

const skillColors: Record<string, string> = {
  Montagem: '#6366f1',
  Soldagem: '#f59e0b',
  Inspeção: '#10b981',
  Embalagem: '#ec4899',
  Manutenção: '#8b5cf6',
  Operação: '#06b6d4',
  Qualidade: '#14b8a6',
  Logística: '#f97316',
};

function getSkillColor(skill: string): string {
  return skillColors[skill] || colors.primary;
}

interface WorkersPanelProps {
  workers: Worker[];
  postoId: string;
  postoLabel: string;
  onClose: () => void;
  onEdit: () => void;
  onAddWorker: (
    postoId: string,
    workerData: Omit<Worker, 'id' | 'postoId' | 'lastActivity'>,
  ) => void;
  onDeleteWorker: (workerId: string) => void;
  onUpdateWorker: (workerId: string, patch: Partial<Worker>) => void;
}

const availableSkills = [
  'Montagem',
  'Soldagem',
  'Inspeção',
  'Embalagem',
  'Manutenção',
  'Operação',
  'Qualidade',
  'Logística',
];

const availableShifts = [
  'Manhã (06:00 - 14:00)',
  'Tarde (14:00 - 22:00)',
  'Noite (22:00 - 06:00)',
];

export function WorkersPanel({
  workers,
  postoId,
  postoLabel,
  onClose,
  onEdit,
  onAddWorker,
  onDeleteWorker,
  onUpdateWorker,
}: WorkersPanelProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<
    'all' | 'available' | 'busy' | 'offline'
  >('all');
  const [expandedWorkerId, setExpandedWorkerId] = useState<string | null>(null);
  const [isAddingWorker, setIsAddingWorker] = useState(false);
  const [newWorker, setNewWorker] = useState({
    name: '',
    role: '',
    status: 'available' as Worker['status'],
    skills: [] as string[],
    shift: availableShifts[0],
    sector: '',
    contact: '',
  });

  const resetNewWorkerForm = () => {
    setNewWorker({
      name: '',
      role: '',
      status: 'available',
      skills: [],
      shift: availableShifts[0],
      sector: '',
      contact: '',
    });
    setIsAddingWorker(false);
  };

  const handleAddWorker = () => {
    if (!newWorker.name.trim() || !newWorker.role.trim()) return;
    onAddWorker(postoId, newWorker);
    resetNewWorkerForm();
  };

  const toggleSkill = (skill: string) => {
    setNewWorker((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const filteredWorkers = workers.filter((worker) => {
    const matchesSearch =
      worker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      worker.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      worker.skills.some((skill) =>
        skill.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    const matchesStatus =
      filterStatus === 'all' || worker.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const availableCount = workers.filter((w) => w.status === 'available').length;
  const busyCount = workers.filter((w) => w.status === 'busy').length;
  const offlineCount = workers.filter((w) => w.status === 'offline').length;

  return (
    <aside
      style={{
        width: 340,
        background: colors.surface,
        borderLeft: `1px solid ${colors.border}`,
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '-4px 0 16px rgba(0,0,0,0.2)',
        position: 'relative',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '16px 20px',
          borderBottom: `1px solid ${colors.border}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <h2
            style={{
              margin: 0,
              fontSize: 14,
              fontWeight: 700,
              color: colors.text,
              textTransform: 'uppercase',
              letterSpacing: 1,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span style={{ fontSize: 18 }}>👥</span>
            Equipe
          </h2>
          <div
            style={{
              marginTop: 4,
              fontSize: 12,
              color: colors.primary,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: colors.primary,
              }}
            />
            {postoLabel}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            onClick={onEdit}
            style={{
              ...buttonBase,
              background: colors.primary,
              color: '#fff',
              padding: '8px 12px',
              fontSize: 12,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = colors.primaryHover;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = colors.primary;
            }}
          >
            ✏️ Editar
          </button>
          <button
            type="button"
            onClick={onClose}
            style={{
              ...buttonBase,
              background: colors.surfaceLight,
              color: colors.textMuted,
              padding: '8px 12px',
              fontSize: 12,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = colors.danger;
              e.currentTarget.style.color = '#fff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = colors.surfaceLight;
              e.currentTarget.style.color = colors.textMuted;
            }}
          >
            ✕
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 8,
          padding: '12px 20px',
          borderBottom: `1px solid ${colors.border}`,
        }}
      >
        <div
          style={{
            background: `${colors.success}15`,
            borderRadius: 8,
            padding: '10px 8px',
            textAlign: 'center',
            border: `1px solid ${colors.success}30`,
          }}
        >
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: colors.success,
            }}
          >
            {availableCount}
          </div>
          <div style={{ fontSize: 10, color: colors.textMuted, marginTop: 2 }}>
            Disponíveis
          </div>
        </div>
        <div
          style={{
            background: '#f59e0b15',
            borderRadius: 8,
            padding: '10px 8px',
            textAlign: 'center',
            border: '1px solid #f59e0b30',
          }}
        >
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: '#f59e0b',
            }}
          >
            {busyCount}
          </div>
          <div style={{ fontSize: 10, color: colors.textMuted, marginTop: 2 }}>
            Ocupados
          </div>
        </div>
        <div
          style={{
            background: `${colors.danger}15`,
            borderRadius: 8,
            padding: '10px 8px',
            textAlign: 'center',
            border: `1px solid ${colors.danger}30`,
          }}
        >
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: colors.danger,
            }}
          >
            {offlineCount}
          </div>
          <div style={{ fontSize: 10, color: colors.textMuted, marginTop: 2 }}>
            Offline
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div
        style={{
          padding: '12px 20px',
          borderBottom: `1px solid ${colors.border}`,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div style={{ position: 'relative' }}>
          <input
            type="text"
            placeholder="Buscar por nome, cargo ou habilidade..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              ...inputStyle,
              width: '100%',
              paddingLeft: 36,
              fontSize: 13,
            }}
          />
          <span
            style={{
              position: 'absolute',
              left: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              fontSize: 14,
              opacity: 0.5,
            }}
          >
            🔍
          </span>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {(['all', 'available', 'busy', 'offline'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilterStatus(status)}
              style={{
                flex: 1,
                padding: '6px 8px',
                fontSize: 11,
                fontWeight: 600,
                border: 'none',
                borderRadius: 6,
                cursor: 'pointer',
                background:
                  filterStatus === status
                    ? colors.primary
                    : colors.surfaceLight,
                color: filterStatus === status ? '#fff' : colors.textMuted,
                transition: 'all 0.2s',
              }}
            >
              {status === 'all'
                ? 'Todos'
                : status === 'available'
                  ? 'Disp.'
                  : status === 'busy'
                    ? 'Ocup.'
                    : 'Off'}
            </button>
          ))}
        </div>
      </div>

      {/* Add Worker Button */}
      <div
        style={{
          padding: '12px 20px',
          borderBottom: `1px solid ${colors.border}`,
        }}
      >
        <button
          type="button"
          onClick={() => setIsAddingWorker(true)}
          style={{
            ...buttonBase,
            width: '100%',
            background: colors.success,
            color: '#fff',
            justifyContent: 'center',
            padding: '12px 16px',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = colors.successHover;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = colors.success;
          }}
        >
          ➕ Adicionar Trabalhador
        </button>
      </div>

      {/* Add Worker Form Modal */}
      {isAddingWorker && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              resetNewWorkerForm();
            }
          }}
        >
          <div
            style={{
              background: colors.surface,
              borderRadius: 12,
              width: 380,
              maxHeight: '85vh',
              overflowY: 'auto',
              overflowX: 'hidden',
              boxShadow: '0 16px 48px rgba(0,0,0,0.4)',
              border: `1px solid ${colors.border}`,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                padding: '16px 20px',
                borderBottom: `1px solid ${colors.border}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <h3
                style={{
                  margin: 0,
                  fontSize: 14,
                  fontWeight: 700,
                  color: colors.text,
                }}
              >
                ➕ Novo Trabalhador
              </h3>
              <button
                type="button"
                onClick={resetNewWorkerForm}
                style={{
                  background: 'none',
                  border: 'none',
                  color: colors.textMuted,
                  cursor: 'pointer',
                  fontSize: 18,
                }}
              >
                ✕
              </button>
            </div>

            <div
              style={{
                padding: 20,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                boxSizing: 'border-box',
              }}
            >
              {/* Name */}
              <label
                style={{ display: 'flex', flexDirection: 'column', gap: 4 }}
              >
                <span
                  style={{
                    fontSize: 12,
                    color: colors.textMuted,
                    fontWeight: 600,
                  }}
                >
                  Nome *
                </span>
                <input
                  type="text"
                  value={newWorker.name}
                  onChange={(e) =>
                    setNewWorker((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Nome completo"
                  style={{ ...inputStyle, width: '100%' }}
                />
              </label>

              {/* Role */}
              <label
                style={{ display: 'flex', flexDirection: 'column', gap: 4 }}
              >
                <span
                  style={{
                    fontSize: 12,
                    color: colors.textMuted,
                    fontWeight: 600,
                  }}
                >
                  Cargo *
                </span>
                <input
                  type="text"
                  value={newWorker.role}
                  onChange={(e) =>
                    setNewWorker((prev) => ({ ...prev, role: e.target.value }))
                  }
                  placeholder="Ex: Operador de Máquinas"
                  style={{ ...inputStyle, width: '100%' }}
                />
              </label>

              {/* Status */}
              <label
                style={{ display: 'flex', flexDirection: 'column', gap: 4 }}
              >
                <span
                  style={{
                    fontSize: 12,
                    color: colors.textMuted,
                    fontWeight: 600,
                  }}
                >
                  Status
                </span>
                <select
                  value={newWorker.status}
                  onChange={(e) =>
                    setNewWorker((prev) => ({
                      ...prev,
                      status: e.target.value as Worker['status'],
                    }))
                  }
                  style={{ ...inputStyle, width: '100%' }}
                >
                  <option value="available">Disponível</option>
                  <option value="busy">Ocupado</option>
                  <option value="offline">Offline</option>
                </select>
              </label>

              {/* Shift */}
              <label
                style={{ display: 'flex', flexDirection: 'column', gap: 4 }}
              >
                <span
                  style={{
                    fontSize: 12,
                    color: colors.textMuted,
                    fontWeight: 600,
                  }}
                >
                  Turno
                </span>
                <select
                  value={newWorker.shift}
                  onChange={(e) =>
                    setNewWorker((prev) => ({ ...prev, shift: e.target.value }))
                  }
                  style={{ ...inputStyle, width: '100%' }}
                >
                  {availableShifts.map((shift) => (
                    <option key={shift} value={shift}>
                      {shift}
                    </option>
                  ))}
                </select>
              </label>

              {/* Sector */}
              <label
                style={{ display: 'flex', flexDirection: 'column', gap: 4 }}
              >
                <span
                  style={{
                    fontSize: 12,
                    color: colors.textMuted,
                    fontWeight: 600,
                  }}
                >
                  Setor
                </span>
                <input
                  type="text"
                  value={newWorker.sector}
                  onChange={(e) =>
                    setNewWorker((prev) => ({
                      ...prev,
                      sector: e.target.value,
                    }))
                  }
                  placeholder="Ex: Linha A"
                  style={{ ...inputStyle, width: '100%' }}
                />
              </label>

              {/* Contact */}
              <label
                style={{ display: 'flex', flexDirection: 'column', gap: 4 }}
              >
                <span
                  style={{
                    fontSize: 12,
                    color: colors.textMuted,
                    fontWeight: 600,
                  }}
                >
                  Contato
                </span>
                <input
                  type="text"
                  value={newWorker.contact}
                  onChange={(e) =>
                    setNewWorker((prev) => ({
                      ...prev,
                      contact: e.target.value,
                    }))
                  }
                  placeholder="(11) 99999-9999"
                  style={{ ...inputStyle, width: '100%' }}
                />
              </label>

              {/* Skills */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span
                  style={{
                    fontSize: 12,
                    color: colors.textMuted,
                    fontWeight: 600,
                  }}
                >
                  Habilidades
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {availableSkills.map((skill) => (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleSkill(skill)}
                      style={{
                        padding: '4px 10px',
                        borderRadius: 12,
                        fontSize: 11,
                        fontWeight: 600,
                        border: 'none',
                        cursor: 'pointer',
                        background: newWorker.skills.includes(skill)
                          ? `${getSkillColor(skill)}30`
                          : colors.surfaceLight,
                        color: newWorker.skills.includes(skill)
                          ? getSkillColor(skill)
                          : colors.textMuted,
                        transition: 'all 0.2s',
                      }}
                    >
                      {newWorker.skills.includes(skill) ? '✓ ' : ''}
                      {skill}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
                <button
                  type="button"
                  onClick={resetNewWorkerForm}
                  style={{
                    ...buttonBase,
                    flex: 1,
                    background: colors.surfaceLight,
                    color: colors.textMuted,
                    justifyContent: 'center',
                  }}
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleAddWorker}
                  disabled={!newWorker.name.trim() || !newWorker.role.trim()}
                  style={{
                    ...buttonBase,
                    flex: 1,
                    background:
                      newWorker.name.trim() && newWorker.role.trim()
                        ? colors.success
                        : colors.surfaceLight,
                    color:
                      newWorker.name.trim() && newWorker.role.trim()
                        ? '#fff'
                        : colors.textMuted,
                    justifyContent: 'center',
                    cursor:
                      newWorker.name.trim() && newWorker.role.trim()
                        ? 'pointer'
                        : 'not-allowed',
                  }}
                >
                  Adicionar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Workers List */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '12px 20px',
        }}
      >
        {filteredWorkers.length === 0 ? (
          <div
            style={{
              color: colors.textMuted,
              fontSize: 14,
              textAlign: 'center',
              marginTop: 40,
            }}
          >
            <span
              style={{
                fontSize: 40,
                display: 'block',
                marginBottom: 12,
                opacity: 0.5,
              }}
            >
              🔍
            </span>
            Nenhum trabalhador encontrado.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {filteredWorkers.map((worker) => {
              const isExpanded = expandedWorkerId === worker.id;
              return (
                <div
                  key={worker.id}
                  style={{
                    background: colors.surfaceLight,
                    borderRadius: 10,
                    overflow: 'hidden',
                    border: `1px solid ${colors.border}`,
                    transition: 'all 0.2s',
                  }}
                >
                  {/* Worker Card Header */}
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedWorkerId(isExpanded ? null : worker.id)
                    }
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    {/* Avatar */}
                    <div
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: '50%',
                        background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryHover})`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 16,
                        fontWeight: 700,
                        color: '#fff',
                        flexShrink: 0,
                        boxShadow: '0 2px 8px rgba(99, 102, 241, 0.3)',
                      }}
                    >
                      {worker.name
                        .split(' ')
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join('')}
                    </div>

                    {/* Info */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: 14,
                          fontWeight: 600,
                          color: colors.text,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {worker.name}
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          color: colors.textMuted,
                          marginTop: 2,
                        }}
                      >
                        {worker.role}
                      </div>
                    </div>

                    {/* Status Badge */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '4px 10px',
                        borderRadius: 20,
                        background: `${statusColors[worker.status]}20`,
                        border: `1px solid ${statusColors[worker.status]}40`,
                      }}
                    >
                      <span
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          background: statusColors[worker.status],
                          boxShadow: `0 0 6px ${statusColors[worker.status]}`,
                        }}
                      />
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          color: statusColors[worker.status],
                        }}
                      >
                        {statusLabels[worker.status]}
                      </span>
                    </div>

                    {/* Expand Icon */}
                    <span
                      style={{
                        fontSize: 12,
                        color: colors.textMuted,
                        transition: 'transform 0.2s',
                        transform: isExpanded ? 'rotate(180deg)' : 'rotate(0)',
                      }}
                    >
                      ▼
                    </span>
                  </button>

                  {/* Expanded Details */}
                  {isExpanded && (
                    <div
                      style={{
                        padding: '0 14px 14px',
                        borderTop: `1px solid ${colors.border}`,
                        marginTop: 0,
                      }}
                    >
                      {/* Status Toggle */}
                      <div style={{ marginTop: 12 }}>
                        <div
                          style={{
                            fontSize: 11,
                            fontWeight: 600,
                            color: colors.textMuted,
                            textTransform: 'uppercase',
                            marginBottom: 8,
                          }}
                        >
                          Alterar Status
                        </div>
                        <div style={{ display: 'flex', gap: 6 }}>
                          {(['available', 'busy', 'offline'] as const).map(
                            (status) => (
                              <button
                                key={status}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onUpdateWorker(worker.id, { status });
                                }}
                                style={{
                                  flex: 1,
                                  padding: '6px 8px',
                                  fontSize: 10,
                                  fontWeight: 600,
                                  border: 'none',
                                  borderRadius: 6,
                                  cursor: 'pointer',
                                  background:
                                    worker.status === status
                                      ? statusColors[status]
                                      : `${statusColors[status]}20`,
                                  color:
                                    worker.status === status
                                      ? '#fff'
                                      : statusColors[status],
                                  transition: 'all 0.2s',
                                }}
                              >
                                {statusLabels[status]}
                              </button>
                            ),
                          )}
                        </div>
                      </div>

                      {/* Skills */}
                      <div style={{ marginTop: 12 }}>
                        <div
                          style={{
                            fontSize: 11,
                            fontWeight: 600,
                            color: colors.textMuted,
                            textTransform: 'uppercase',
                            marginBottom: 8,
                          }}
                        >
                          Habilidades
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: 6,
                          }}
                        >
                          {worker.skills.map((skill) => (
                            <span
                              key={skill}
                              style={{
                                padding: '4px 10px',
                                borderRadius: 12,
                                fontSize: 11,
                                fontWeight: 600,
                                background: `${getSkillColor(skill)}20`,
                                color: getSkillColor(skill),
                                border: `1px solid ${getSkillColor(skill)}40`,
                              }}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Current Assignment */}
                      {worker.currentAssignment && (
                        <div style={{ marginTop: 12 }}>
                          <div
                            style={{
                              fontSize: 11,
                              fontWeight: 600,
                              color: colors.textMuted,
                              textTransform: 'uppercase',
                              marginBottom: 6,
                            }}
                          >
                            Tarefa Atual
                          </div>
                          <div
                            style={{
                              padding: '8px 12px',
                              background: colors.surface,
                              borderRadius: 6,
                              fontSize: 13,
                              color: colors.text,
                              border: `1px solid ${colors.border}`,
                            }}
                          >
                            📋 {worker.currentAssignment}
                          </div>
                        </div>
                      )}

                      {/* Shift Info */}
                      <div
                        style={{
                          marginTop: 12,
                          display: 'grid',
                          gridTemplateColumns: '1fr 1fr',
                          gap: 8,
                        }}
                      >
                        <div
                          style={{
                            padding: '8px 10px',
                            background: colors.surface,
                            borderRadius: 6,
                            border: `1px solid ${colors.border}`,
                          }}
                        >
                          <div
                            style={{
                              fontSize: 10,
                              color: colors.textMuted,
                              marginBottom: 2,
                            }}
                          >
                            Turno
                          </div>
                          <div
                            style={{
                              fontSize: 12,
                              fontWeight: 600,
                              color: colors.text,
                            }}
                          >
                            {worker.shift}
                          </div>
                        </div>
                        <div
                          style={{
                            padding: '8px 10px',
                            background: colors.surface,
                            borderRadius: 6,
                            border: `1px solid ${colors.border}`,
                          }}
                        >
                          <div
                            style={{
                              fontSize: 10,
                              color: colors.textMuted,
                              marginBottom: 2,
                            }}
                          >
                            Setor
                          </div>
                          <div
                            style={{
                              fontSize: 12,
                              fontWeight: 600,
                              color: colors.text,
                            }}
                          >
                            {worker.sector}
                          </div>
                        </div>
                      </div>

                      {/* Contact */}
                      {worker.contact && (
                        <div
                          style={{
                            marginTop: 12,
                            padding: '8px 12px',
                            background: colors.surface,
                            borderRadius: 6,
                            border: `1px solid ${colors.border}`,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                          }}
                        >
                          <span style={{ fontSize: 14 }}>📞</span>
                          <span style={{ fontSize: 12, color: colors.text }}>
                            {worker.contact}
                          </span>
                        </div>
                      )}

                      {/* Last Activity */}
                      {worker.lastActivity && (
                        <div
                          style={{
                            marginTop: 10,
                            fontSize: 11,
                            color: colors.textMuted,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                          }}
                        >
                          <span>🕐</span>
                          Última atividade: {worker.lastActivity}
                        </div>
                      )}

                      {/* Delete Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (
                            window.confirm(
                              `Tem certeza que deseja remover ${worker.name}?`,
                            )
                          ) {
                            onDeleteWorker(worker.id);
                            setExpandedWorkerId(null);
                          }
                        }}
                        style={{
                          ...buttonBase,
                          width: '100%',
                          marginTop: 16,
                          background: `${colors.danger}15`,
                          color: colors.danger,
                          justifyContent: 'center',
                          border: `1px solid ${colors.danger}30`,
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = colors.danger;
                          e.currentTarget.style.color = '#fff';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = `${colors.danger}15`;
                          e.currentTarget.style.color = colors.danger;
                        }}
                      >
                        🗑️ Remover Trabalhador
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          padding: '12px 20px',
          background: colors.bg,
          borderTop: `1px solid ${colors.border}`,
          fontSize: 11,
          color: colors.textMuted,
          lineHeight: 1.6,
        }}
      >
        <strong style={{ color: colors.text }}>
          📊 {postoLabel} - Resumo:
        </strong>
        <br />
        Total: {workers.length} trabalhadores alocados
        <br />• {availableCount} disponíveis • {busyCount} ocupados •{' '}
        {offlineCount} offline
      </div>
    </aside>
  );
}
