import { Fragment } from 'react';
import { Stage, Layer, Rect, Circle, Text, Transformer } from 'react-konva';
import type Konva from 'konva';
import type { MutableRefObject, RefObject } from 'react';
import { colors } from '../theme';
import type { LayoutItem } from '../types';

export function CanvasStage({
  stageSize,
  stageRef,
  trRef,
  shapeRefs,
  items,
  selectedId,
  onStageMouseDown,
  onSelectId,
  onDragMove,
  onTransformEnd,
}: {
  stageSize: { width: number; height: number };
  stageRef: RefObject<Konva.Stage | null>;
  trRef: RefObject<Konva.Transformer | null>;
  shapeRefs: MutableRefObject<Record<string, Konva.Shape>>;
  items: LayoutItem[];
  selectedId: string | null;
  onStageMouseDown: (e: Konva.KonvaEventObject<MouseEvent>) => void;
  onSelectId: (id: string) => void;
  onDragMove: (id: string, e: Konva.KonvaEventObject<DragEvent>) => void;
  onTransformEnd: (id: string) => void;
}) {
  return (
    <div
      id="konva-container"
      style={{
        flex: 1,
        background: `radial-gradient(circle at 50% 50%, ${colors.canvas} 0%, #0f172a 100%)`,
        backgroundImage: `
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
        backgroundSize: '40px 40px',
      }}
    >
      <Stage
        width={stageSize.width}
        height={stageSize.height}
        ref={stageRef}
        onMouseDown={onStageMouseDown}
      >
        <Layer>
          {items.map((item) => {
            const isSelected = item.id === selectedId;

            if (item.type === 'rect') {
              return (
                <Fragment key={item.id}>
                  <Rect
                    ref={(node) => {
                      if (node) shapeRefs.current[item.id] = node;
                    }}
                    x={item.x}
                    y={item.y}
                    width={item.width}
                    height={item.height}
                    rotation={item.rotation || 0}
                    draggable
                    onClick={() => onSelectId(item.id)}
                    onTap={() => onSelectId(item.id)}
                    onDragMove={(e) => onDragMove(item.id, e)}
                    onTransformEnd={() => onTransformEnd(item.id)}
                    stroke={
                      isSelected
                        ? colors.shapeStrokeSelected
                        : colors.shapeStroke
                    }
                    strokeWidth={isSelected ? 3 : 2}
                    fill={colors.shapeFill}
                    shadowColor="black"
                    shadowBlur={isSelected ? 16 : 8}
                    shadowOpacity={0.4}
                    cornerRadius={6}
                  />
                  <Text
                    x={item.x + 14}
                    y={item.y + (item.height ?? 90) / 2 - 7}
                    text={item.label || ''}
                    fontSize={14}
                    fontStyle="bold"
                    fill={colors.text}
                    listening={false}
                  />
                </Fragment>
              );
            }

            if (item.type === 'circle') {
              return (
                <Fragment key={item.id}>
                  <Circle
                    ref={(node) => {
                      if (node) shapeRefs.current[item.id] = node;
                    }}
                    x={item.x}
                    y={item.y}
                    radius={item.radius}
                    rotation={item.rotation || 0}
                    draggable
                    onClick={() => onSelectId(item.id)}
                    onTap={() => onSelectId(item.id)}
                    onDragMove={(e) => onDragMove(item.id, e)}
                    onTransformEnd={() => onTransformEnd(item.id)}
                    stroke={
                      isSelected
                        ? colors.shapeStrokeSelected
                        : colors.shapeStroke
                    }
                    strokeWidth={isSelected ? 3 : 2}
                    fill={colors.shapeFill}
                    shadowColor="black"
                    shadowBlur={isSelected ? 16 : 8}
                    shadowOpacity={0.4}
                  />
                  <Text
                    x={
                      item.x -
                      (item.label?.length ? item.label.length * 3.5 : 10)
                    }
                    y={item.y - 6}
                    text={item.label || ''}
                    fontSize={12}
                    fontStyle="bold"
                    fill={colors.text}
                    listening={false}
                  />
                </Fragment>
              );
            }

            return null;
          })}

          <Transformer
            ref={trRef}
            rotateEnabled
            enabledAnchors={[
              'top-left',
              'top-right',
              'bottom-left',
              'bottom-right',
              'middle-left',
              'middle-right',
              'top-center',
              'bottom-center',
            ]}
            borderStroke={colors.shapeStrokeSelected}
            anchorFill={colors.shapeStrokeSelected}
            anchorStroke="#fff"
            anchorSize={10}
            anchorCornerRadius={3}
            boundBoxFunc={(oldBox, newBox) => {
              if (newBox.width < 30 || newBox.height < 30) return oldBox;
              return newBox;
            }}
          />
        </Layer>
      </Stage>
    </div>
  );
}
