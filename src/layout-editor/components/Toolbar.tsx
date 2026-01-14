import { buttonBase, colors } from '../theme';

export function Toolbar({
  onAddRect,
  onAddCircle,
  onDeleteSelected,
  onSave,
  onLoad,
  hasSelection,
}: {
  onAddRect: () => void;
  onAddCircle: () => void;
  onDeleteSelected: () => void;
  onSave: () => void;
  onLoad: () => void;
  hasSelection: boolean;
}) {
  return (
    <header
      style={{
        padding: '12px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        background: colors.surface,
        borderBottom: `1px solid ${colors.border}`,
        boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
      }}
    >
      <h1
        style={{
          margin: 0,
          fontSize: 18,
          fontWeight: 700,
          color: colors.text,
          letterSpacing: -0.5,
        }}
      >
        🏭 Layout Editor
      </h1>

      <div
        style={{
          width: 1,
          height: 28,
          background: colors.border,
          margin: '0 8px',
        }}
      />

      <button
        onClick={onAddRect}
        style={{
          ...buttonBase,
          background: colors.primary,
          color: '#fff',
          alignContent: 'center',
        }}
        onMouseOver={(e) =>
          (e.currentTarget.style.background = colors.primaryHover)
        }
        onMouseOut={(e) => (e.currentTarget.style.background = colors.primary)}
      >
        ＋ Posto
      </button>

      <button
        onClick={onAddCircle}
        style={{
          ...buttonBase,
          background: colors.surfaceLight,
          color: colors.text,
        }}
        onMouseOver={(e) => (e.currentTarget.style.background = colors.border)}
        onMouseOut={(e) =>
          (e.currentTarget.style.background = colors.surfaceLight)
        }
      >
        ◯ Sensor
      </button>

      <button
        onClick={onDeleteSelected}
        disabled={!hasSelection}
        style={{
          ...buttonBase,
          background: hasSelection ? colors.danger : colors.surfaceLight,
          color: hasSelection ? '#fff' : colors.textMuted,
          cursor: hasSelection ? 'pointer' : 'not-allowed',
          opacity: hasSelection ? 1 : 0.6,
        }}
        onMouseOver={(e) =>
          hasSelection &&
          (e.currentTarget.style.background = colors.dangerHover)
        }
        onMouseOut={(e) =>
          hasSelection && (e.currentTarget.style.background = colors.danger)
        }
      >
        🗑 Excluir
      </button>

      <div style={{ flex: 1 }} />

      <button
        onClick={onSave}
        style={{ ...buttonBase, background: colors.success, color: '#fff' }}
        onMouseOver={(e) =>
          (e.currentTarget.style.background = colors.successHover)
        }
        onMouseOut={(e) => (e.currentTarget.style.background = colors.success)}
      >
        💾 Salvar
      </button>

      <button
        onClick={onLoad}
        style={{
          ...buttonBase,
          background: colors.surfaceLight,
          color: colors.text,
        }}
        onMouseOver={(e) => (e.currentTarget.style.background = colors.border)}
        onMouseOut={(e) =>
          (e.currentTarget.style.background = colors.surfaceLight)
        }
      >
        📂 Carregar
      </button>
    </header>
  );
}
