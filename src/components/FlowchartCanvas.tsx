import React from 'react';
import { FlowchartDef, FlowEdge, FlowNode } from '../types/dsa';

interface FlowchartCanvasProps {
  flowchart: FlowchartDef;
  activeNodeId?: string;
  activeEdgeId?: string;
  activeBranch?: string;
  onSelectNode?: (nodeId: string) => void;
  compact?: boolean;
}

function getAnchorPoint(node: FlowNode, targetX: number, targetY: number) {
  const w = node.w ?? (node.type === 'decision' ? 160 : 185);
  const h = node.h ?? (node.type === 'decision' ? 66 : 44);
  const dx = targetX - node.x;
  const dy = targetY - node.y;

  if (Math.abs(dx) < 8 && dy > 0) return { x: node.x, y: node.y + h / 2 };
  if (Math.abs(dx) < 8 && dy < 0) return { x: node.x, y: node.y - h / 2 };
  if (Math.abs(dy) < 12 && dx > 0) return { x: node.x + w / 2, y: node.y };
  if (Math.abs(dy) < 12 && dx < 0) return { x: node.x - w / 2, y: node.y };

  if (Math.abs(dx) > Math.abs(dy) * 1.4) {
    return { x: node.x + Math.sign(dx) * (w / 2), y: node.y };
  }
  return { x: node.x, y: node.y + Math.sign(dy) * (h / 2) };
}

function computeEdgeGeometry(edge: FlowEdge, nodeMap: Map<string, FlowNode>) {
  const from = nodeMap.get(edge.from);
  const to = nodeMap.get(edge.to);
  if (!from || !to) return { d: '', lx: 0, ly: 0 };

  if (edge.path) {
    return {
      d: edge.path,
      lx: edge.labelX ?? (from.x + to.x) / 2,
      ly: edge.labelY ?? (from.y + to.y) / 2,
    };
  }

  const start = getAnchorPoint(from, to.x, to.y);
  const end = getAnchorPoint(to, from.x, from.y);
  const dx = Math.abs(end.x - start.x);
  const dy = Math.abs(end.y - start.y);

  let d: string;
  let lx: number;
  let ly: number;

  if (dx < 6 || dy < 6) {
    d = `M ${start.x} ${start.y} L ${end.x} ${end.y}`;
    lx = (start.x + end.x) / 2 + (dx < 6 ? 12 : 0);
    ly = (start.y + end.y) / 2 - (dy < 6 ? 8 : 0);
  } else {
    const sideExit = Math.abs(start.y - from.y) < 4;
    if (sideExit) {
      d = `M ${start.x} ${start.y} L ${end.x} ${start.y} L ${end.x} ${end.y}`;
      lx = (start.x + end.x) / 2;
      ly = start.y - 8;
    } else {
      const midY = (start.y + end.y) / 2;
      d = `M ${start.x} ${start.y} L ${start.x} ${midY} L ${end.x} ${midY} L ${end.x} ${end.y}`;
      lx = (start.x + end.x) / 2;
      ly = midY - 7;
    }
  }

  return { d, lx: edge.labelX ?? lx, ly: edge.labelY ?? ly };
}

export const FlowchartCanvas: React.FC<FlowchartCanvasProps> = ({
  flowchart,
  activeNodeId,
  activeEdgeId,
  activeBranch,
  onSelectNode,
  compact = false,
}) => {
  const nodeMap = React.useMemo(() => {
    const map = new Map<string, FlowNode>();
    flowchart.nodes.forEach((n) => map.set(n.id, n));
    return map;
  }, [flowchart.nodes]);

  const markerId = React.useId().replace(/:/g, '');

  return (
    <div className={`w-full overflow-x-auto ${compact ? '' : 'py-1'}`}>
      <svg
        viewBox={`0 0 ${flowchart.viewBoxWidth} ${flowchart.viewBoxHeight}`}
        className="w-full h-auto block mx-auto"
        style={{ maxHeight: compact ? 250 : 410 }}
        role="img"
        aria-label="Algorithm control flow diagram"
      >
        <defs>
          <marker
            id={`arrow-${markerId}`}
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--svg-edge)" />
          </marker>
          <marker
            id={`arrow-active-${markerId}`}
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--svg-edge-active)" />
          </marker>
        </defs>

        <pattern id={`grid-${markerId}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.9" fill="var(--svg-bg-dot)" />
        </pattern>
        <rect
          x="0"
          y="0"
          width={flowchart.viewBoxWidth}
          height={flowchart.viewBoxHeight}
          fill={`url(#grid-${markerId})`}
          rx="10"
        />

        {/* Edges */}
        {flowchart.edges.map((edge) => {
          const isActive = edge.id === activeEdgeId;
          const { d, lx, ly } = computeEdgeGeometry(edge, nodeMap);
          return (
            <g key={edge.id}>
              <path
                d={d}
                fill="none"
                stroke={isActive ? 'var(--svg-edge-active)' : 'var(--svg-edge)'}
                strokeWidth={isActive ? 2.4 : 1.5}
                strokeLinejoin="round"
                markerEnd={`url(#arrow-${isActive ? 'active-' : ''}${markerId})`}
                className={isActive ? 'flow-edge-active' : ''}
              />
              {edge.label && (
                <g transform={`translate(${lx}, ${ly})`}>
                  <rect
                    x={-(edge.label.length * 3.1 + 6)}
                    y={-8.5}
                    width={edge.label.length * 6.2 + 12}
                    height={16}
                    rx="4"
                    fill={isActive ? 'var(--svg-active-fill)' : 'var(--svg-label-bg)'}
                    stroke={isActive ? 'var(--svg-active-stroke)' : 'var(--svg-label-border)'}
                    strokeWidth="0.95"
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={isActive ? 'var(--svg-active-text)' : 'var(--svg-label-text)'}
                    fontSize="10"
                    fontWeight={isActive ? '600' : '500'}
                    fontFamily="var(--font-sans)"
                  >
                    {edge.label}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Nodes */}
        {flowchart.nodes.map((node) => {
          const isActive = node.id === activeNodeId;
          const w = node.w ?? (node.type === 'decision' ? 160 : 185);
          const h = node.h ?? (node.type === 'decision' ? 66 : 44);
          const hw = w / 2;
          const hh = h / 2;

          let fill = 'var(--svg-node-fill)';
          let stroke = 'var(--svg-node-stroke)';
          let textColor = 'var(--svg-node-text)';
          let subColor = 'var(--svg-node-sub)';

          if (node.type === 'start' || node.type === 'end') {
            fill = isActive ? '#0284C7' : node.type === 'end' ? 'var(--svg-end-fill)' : 'var(--svg-start-fill)';
            stroke = isActive ? '#38BDF8' : node.type === 'end' ? 'var(--svg-end-stroke)' : 'var(--svg-start-stroke)';
            textColor = isActive ? '#FFFFFF' : node.type === 'end' ? 'var(--svg-end-text)' : 'var(--svg-start-text)';
            subColor = isActive ? '#E0F2FE' : 'var(--svg-node-sub)';
          } else if (node.type === 'decision') {
            fill = isActive ? 'var(--svg-decision-active-fill)' : 'var(--svg-node-fill)';
            stroke = isActive ? 'var(--svg-decision-active-stroke)' : 'var(--svg-node-stroke)';
            textColor = isActive ? 'var(--svg-decision-active-text)' : 'var(--svg-node-text)';
          } else if (isActive) {
            fill = 'var(--svg-active-fill)';
            stroke = 'var(--svg-active-stroke)';
            textColor = 'var(--svg-active-text)';
            subColor = 'var(--svg-active-text)';
          }

          return (
            <g
              key={node.id}
              onClick={() => onSelectNode?.(node.id)}
              className={onSelectNode ? 'cursor-pointer' : ''}
            >
              {isActive && node.type !== 'decision' && (
                <rect
                  x={node.x - hw - 4}
                  y={node.y - hh - 4}
                  width={w + 8}
                  height={h + 8}
                  rx={node.type === 'start' || node.type === 'end' ? hh + 4 : 11}
                  fill="none"
                  stroke="var(--svg-edge-active)"
                  strokeOpacity="0.35"
                  strokeWidth="3"
                />
              )}

              {node.type === 'decision' ? (
                <polygon
                  points={`${node.x},${node.y - hh} ${node.x + hw},${node.y} ${node.x},${node.y + hh} ${node.x - hw},${node.y}`}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={isActive ? 2.2 : 1.5}
                  strokeLinejoin="round"
                />
              ) : node.type === 'io' ? (
                <polygon
                  points={`${node.x - hw + 12},${node.y - hh} ${node.x + hw},${node.y - hh} ${node.x + hw - 12},${node.y + hh} ${node.x - hw},${node.y + hh}`}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={isActive ? 2.2 : 1.5}
                  strokeLinejoin="round"
                />
              ) : (
                <rect
                  x={node.x - hw}
                  y={node.y - hh}
                  width={w}
                  height={h}
                  rx={node.type === 'start' || node.type === 'end' ? hh : 8}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={isActive ? 2.2 : 1.5}
                />
              )}

              <text
                x={node.x}
                y={node.sublabel ? node.y - 5.5 : node.y}
                textAnchor="middle"
                dominantBaseline="central"
                fill={textColor}
                fontSize={node.type === 'decision' ? '10.8' : '11.2'}
                fontWeight="600"
                fontFamily="var(--font-sans)"
              >
                {node.label}
              </text>
              {node.sublabel && (
                <text
                  x={node.x}
                  y={node.y + 9.5}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={subColor}
                  fontSize="9.5"
                  fontFamily="var(--font-mono)"
                >
                  {node.sublabel}
                </text>
              )}
              {isActive && activeBranch && node.type === 'decision' && (
                <text
                  x={node.x}
                  y={node.y + hh + 12}
                  textAnchor="middle"
                  fill="var(--svg-decision-active-stroke)"
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                >
                  → {activeBranch}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
