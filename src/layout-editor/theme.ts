import type React from 'react';

export const colors = {
  primary: '#6366f1',
  primaryHover: '#4f46e5',
  danger: '#ef4444',
  dangerHover: '#dc2626',
  success: '#10b981',
  successHover: '#059669',
  bg: '#0f172a',
  surface: '#1e293b',
  surfaceLight: '#334155',
  text: '#f8fafc',
  textMuted: '#94a3b8',
  border: '#475569',
  canvas: '#1e293b',
  shapeStroke: '#60a5fa',
  shapeStrokeSelected: '#fbbf24',
  shapeFill: '#1e3a5f',
};

export const buttonBase: React.CSSProperties = {
  padding: '10px 18px',
  border: 'none',
  borderRadius: 8,
  fontWeight: 600,
  fontSize: 13,
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
};

export const inputStyle: React.CSSProperties = {
  padding: '10px 12px',
  border: `1px solid ${colors.border}`,
  borderRadius: 8,
  background: colors.surface,
  color: colors.text,
  fontSize: 14,
  outline: 'none',
  transition: 'border-color 0.2s, box-shadow 0.2s',
  boxSizing: 'border-box',
};
