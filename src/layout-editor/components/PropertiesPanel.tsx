import { buttonBase, colors, inputStyle } from '../theme';
import type { LayoutItem } from '../types';

interface PropertiesPanelProps {
  selectedItem: LayoutItem | null;
  onUpdateItem: (id: string, patch: Partial<LayoutItem>) => void;
  onBackToTeam?: () => void;
}

export function PropertiesPanel({
  selectedItem,
  onUpdateItem,
  onBackToTeam,
}: PropertiesPanelProps) {
  return (
    <aside
      style={{
        width: 300,
        background: colors.surface,
        borderLeft: `1px solid ${colors.border}`,
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '-4px 0 16px rgba(0,0,0,0.2)',
      }}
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
        <h2
          style={{
            margin: 0,
            fontSize: 14,
            fontWeight: 700,
            color: colors.text,
            textTransform: 'uppercase',
            letterSpacing: 1,
          }}
        >
          Propriedades
        </h2>
        {onBackToTeam && (
          <button
            type="button"
            onClick={onBackToTeam}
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
            👥 Ver Equipe
          </button>
        )}
      </div>

      <div style={{ flex: 1, padding: 20, overflowY: 'auto' }}>
        {!selectedItem ? (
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
              👆
            </span>
            Selecione um item no canvas para editar suas propriedades.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* ID Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                background: colors.surfaceLight,
                padding: '6px 12px',
                borderRadius: 20,
                fontSize: 12,
                color: colors.textMuted,
                alignSelf: 'flex-start',
              }}
            >
              <span
                style={{
                  background: colors.primary,
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                }}
              />
              {selectedItem.type === 'rect' ? 'Posto' : 'Sensor'}
            </div>

            {/* Label */}
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: colors.textMuted,
                  textTransform: 'uppercase',
                }}
              >
                Nome
              </span>
              <input
                value={selectedItem.label || ''}
                onChange={(e) =>
                  onUpdateItem(selectedItem.id, { label: e.target.value })
                }
                style={inputStyle}
                onFocus={(e) =>
                  (e.currentTarget.style.borderColor = colors.primary)
                }
                onBlur={(e) =>
                  (e.currentTarget.style.borderColor = colors.border)
                }
              />
            </label>

            {/* Position */}
            <div>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: colors.textMuted,
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: 8,
                }}
              >
                Posição
              </span>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 10,
                }}
              >
                <label
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                  }}
                >
                  <span style={{ fontSize: 11, color: colors.textMuted }}>
                    X
                  </span>
                  <input
                    type="number"
                    value={Math.round(selectedItem.x)}
                    onChange={(e) =>
                      onUpdateItem(selectedItem.id, {
                        x: Number(e.target.value),
                      })
                    }
                    style={inputStyle}
                  />
                </label>
                <label
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                  }}
                >
                  <span style={{ fontSize: 11, color: colors.textMuted }}>
                    Y
                  </span>
                  <input
                    type="number"
                    value={Math.round(selectedItem.y)}
                    onChange={(e) =>
                      onUpdateItem(selectedItem.id, {
                        y: Number(e.target.value),
                      })
                    }
                    style={inputStyle}
                  />
                </label>
              </div>
            </div>

            {/* Size */}
            {selectedItem.type === 'rect' && (
              <div>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: colors.textMuted,
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: 8,
                  }}
                >
                  Tamanho
                </span>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 10,
                  }}
                >
                  <label
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 4,
                    }}
                  >
                    <span style={{ fontSize: 11, color: colors.textMuted }}>
                      Largura
                    </span>
                    <input
                      type="number"
                      value={Math.round(selectedItem.width ?? 0)}
                      onChange={(e) =>
                        onUpdateItem(selectedItem.id, {
                          width: Number(e.target.value),
                        })
                      }
                      style={inputStyle}
                    />
                  </label>
                  <label
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 4,
                    }}
                  >
                    <span style={{ fontSize: 11, color: colors.textMuted }}>
                      Altura
                    </span>
                    <input
                      type="number"
                      value={Math.round(selectedItem.height ?? 0)}
                      onChange={(e) =>
                        onUpdateItem(selectedItem.id, {
                          height: Number(e.target.value),
                        })
                      }
                      style={inputStyle}
                    />
                  </label>
                </div>
              </div>
            )}

            {selectedItem.type === 'circle' && (
              <label
                style={{ display: 'flex', flexDirection: 'column', gap: 6 }}
              >
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: colors.textMuted,
                    textTransform: 'uppercase',
                  }}
                >
                  Raio
                </span>
                <input
                  type="number"
                  value={Math.round(selectedItem.radius ?? 0)}
                  onChange={(e) =>
                    onUpdateItem(selectedItem.id, {
                      radius: Number(e.target.value),
                    })
                  }
                  style={inputStyle}
                />
              </label>
            )}

            {/* Rotation */}
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: colors.textMuted,
                  textTransform: 'uppercase',
                }}
              >
                Rotação (°)
              </span>
              <input
                type="number"
                value={Math.round(selectedItem.rotation || 0)}
                onChange={(e) =>
                  onUpdateItem(selectedItem.id, {
                    rotation: Number(e.target.value),
                  })
                }
                style={inputStyle}
              />
            </label>
          </div>
        )}
      </div>

      {/* Hint */}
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
        <strong style={{ color: colors.text }}>💡 Dicas:</strong>
        <br />
        • Arraste para mover
        <br />
        • Use as alças para redimensionar
        <br />• Clique fora para desselecionar
      </div>
    </aside>
  );
}
