'use client'
import type { Spread, SpreadNode } from '../types'

const PRIMARY = '#f97316'
const MUTED = '#292524'
const MUTED_FG = '#a8a29e'
const FG = '#fafaf9'

function nodeColor(node: SpreadNode, focal: number, idx: number) {
  return (node.focus || idx === focal) ? PRIMARY : MUTED
}

function textColor(node: SpreadNode, focal: number, idx: number) {
  return (node.focus || idx === focal) ? FG : MUTED_FG
}

function StatsLayout({ spread }: { spread: Spread }) {
  const { nodes, focal } = spread
  return (
    <g>
      {nodes.map((n, i) => {
        const y = 80 + i * 120
        const isFocal = n.focus || i === focal
        return (
          <g key={i}>
            <text x="320" y={y} textAnchor="middle" fontSize={isFocal ? 64 : 40}
              fontFamily="Instrument Serif, serif" fill={nodeColor(n, focal, i)} fontWeight="bold">
              {n.l}
            </text>
            {n.sub && (
              <text x="320" y={y + 28} textAnchor="middle" fontSize={14}
                fontFamily="Inter, sans-serif" fill={MUTED_FG}>
                {n.sub}
              </text>
            )}
          </g>
        )
      })}
    </g>
  )
}

function ScaleLayout({ spread }: { spread: Spread }) {
  const { nodes, focal } = spread
  const maxVal = nodes.length
  return (
    <g>
      {nodes.map((n, i) => {
        const isFocal = n.focus || i === focal
        const barWidth = isFocal ? 480 : 280
        const y = 80 + i * 110
        return (
          <g key={i}>
            <rect x="80" y={y} width={barWidth} height={60} rx="8" fill={nodeColor(n, focal, i)} opacity={0.8} />
            <text x="96" y={y + 36} fontSize={20} fontFamily="Inter, sans-serif" fill={FG} fontWeight="600">
              {n.l}
            </text>
            {n.sub && (
              <text x={96 + barWidth - 12} y={y + 36} textAnchor="end" fontSize={14}
                fontFamily="Inter, sans-serif" fill={isFocal ? FG : MUTED_FG}>
                {n.sub}
              </text>
            )}
          </g>
        )
      })}
    </g>
  )
}

function TimelineLayout({ spread }: { spread: Spread }) {
  const { nodes, focal } = spread
  const n = nodes.length
  const spacing = 560 / Math.max(n - 1, 1)
  return (
    <g>
      <line x1="40" y1="200" x2="600" y2="200" stroke={MUTED} strokeWidth="2" />
      {nodes.map((node, i) => {
        const x = 40 + i * spacing
        const isFocal = node.focus || i === focal
        return (
          <g key={i}>
            <circle cx={x} cy="200" r={isFocal ? 16 : 10} fill={nodeColor(node, focal, i)} />
            <text x={x} y="240" textAnchor="middle" fontSize={14} fontFamily="Inter, sans-serif"
              fill={textColor(node, focal, i)} fontWeight={isFocal ? '600' : '400'}>
              {node.l}
            </text>
            {node.sub && (
              <text x={x} y="260" textAnchor="middle" fontSize={11} fontFamily="Inter, sans-serif" fill={MUTED_FG}>
                {node.sub}
              </text>
            )}
          </g>
        )
      })}
    </g>
  )
}

function CompareLayout({ spread }: { spread: Spread }) {
  const { nodes, focal } = spread
  const [left, right] = nodes
  return (
    <g>
      <rect x="40" y="80" width="240" height="200" rx="12" fill={nodeColor(left, focal, 0)} opacity={0.85} />
      <rect x="360" y="80" width="240" height="200" rx="12" fill={nodeColor(right, focal, 1)} opacity={0.85} />
      <text x="160" y="175" textAnchor="middle" fontSize={20} fontFamily="Instrument Serif, serif" fill={FG} fontWeight="bold">
        {left?.l}
      </text>
      {left?.sub && <text x="160" y="205" textAnchor="middle" fontSize={13} fontFamily="Inter, sans-serif" fill={MUTED_FG}>{left.sub}</text>}
      <text x="480" y="175" textAnchor="middle" fontSize={20} fontFamily="Instrument Serif, serif" fill={FG} fontWeight="bold">
        {right?.l}
      </text>
      {right?.sub && <text x="480" y="205" textAnchor="middle" fontSize={13} fontFamily="Inter, sans-serif" fill={MUTED_FG}>{right.sub}</text>}
      <text x="320" y="200" textAnchor="middle" fontSize={28} fontFamily="Inter, sans-serif" fill={MUTED_FG}>vs</text>
    </g>
  )
}

function FlowLayout({ spread }: { spread: Spread }) {
  const { nodes, focal } = spread
  const n = nodes.length
  const spacing = 520 / Math.max(n - 1, 1)
  return (
    <g>
      {nodes.map((node, i) => {
        const x = 60 + i * spacing
        const isFocal = node.focus || i === focal
        return (
          <g key={i}>
            {i < n - 1 && (
              <line x1={x + 40} y1="200" x2={x + spacing - 40} y2="200"
                stroke={MUTED_FG} strokeWidth="1.5" markerEnd="url(#arrow)" />
            )}
            <circle cx={x} cy="200" r={isFocal ? 44 : 34} fill={nodeColor(node, focal, i)} />
            <text x={x} y="205" textAnchor="middle" fontSize={12} fontFamily="Inter, sans-serif" fill={FG} fontWeight="600">
              {node.l}
            </text>
          </g>
        )
      })}
      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill={MUTED_FG} />
        </marker>
      </defs>
    </g>
  )
}

function CycleLayout({ spread }: { spread: Spread }) {
  const { nodes, focal } = spread
  const n = nodes.length
  const cx = 320, cy = 190, r = 130
  return (
    <g>
      {nodes.map((node, i) => {
        const angle = (i / n) * Math.PI * 2 - Math.PI / 2
        const nx = cx + r * Math.cos(angle)
        const ny = cy + r * Math.sin(angle)
        const isFocal = node.focus || i === focal
        return (
          <g key={i}>
            <circle cx={nx} cy={ny} r={isFocal ? 44 : 34} fill={nodeColor(node, focal, i)} />
            <text x={nx} y={ny + 4} textAnchor="middle" fontSize={11} fontFamily="Inter, sans-serif" fill={FG} fontWeight="600">
              {node.l}
            </text>
          </g>
        )
      })}
    </g>
  )
}

function LayersLayout({ spread }: { spread: Spread }) {
  const { nodes, focal } = spread
  const bandH = Math.min(80, 300 / nodes.length)
  return (
    <g>
      {nodes.map((node, i) => {
        const y = 60 + i * (bandH + 8)
        const isFocal = node.focus || i === focal
        return (
          <g key={i}>
            <rect x="60" y={y} width="520" height={bandH} rx="8"
              fill={nodeColor(node, focal, i)} opacity={isFocal ? 0.9 : 0.6} />
            <text x="80" y={y + bandH / 2 + 6} fontSize={16} fontFamily="Inter, sans-serif"
              fill={FG} fontWeight={isFocal ? '600' : '400'}>
              {node.l}
            </text>
          </g>
        )
      })}
    </g>
  )
}

function TreeLayout({ spread }: { spread: Spread }) {
  const { nodes, focal } = spread
  const [root, ...children] = nodes
  const childSpacing = children.length > 0 ? 480 / (children.length + 1) : 0
  return (
    <g>
      <circle cx="320" cy="90" r="48" fill={nodeColor(root, focal, 0)} />
      <text x="320" y="95" textAnchor="middle" fontSize={13} fontFamily="Inter, sans-serif" fill={FG} fontWeight="600">
        {root?.l}
      </text>
      {children.map((child, i) => {
        const cx = 80 + (i + 1) * childSpacing
        const isFocal = child.focus || (i + 1) === focal
        return (
          <g key={i}>
            <line x1="320" y1="138" x2={cx} y2="250" stroke={MUTED_FG} strokeWidth="1.5" />
            <circle cx={cx} cy="280" r={isFocal ? 44 : 36} fill={nodeColor(child, focal, i + 1)} />
            <text x={cx} y="285" textAnchor="middle" fontSize={11} fontFamily="Inter, sans-serif" fill={FG} fontWeight="600">
              {child.l}
            </text>
          </g>
        )
      })}
    </g>
  )
}

function MapLayout({ spread }: { spread: Spread }) {
  const { nodes, focal } = spread
  const cols = Math.ceil(Math.sqrt(nodes.length))
  const cellW = 160, cellH = 80
  const startX = (640 - cols * (cellW + 8)) / 2
  const startY = 60
  return (
    <g>
      {nodes.map((node, i) => {
        const col = i % cols
        const row = Math.floor(i / cols)
        const x = startX + col * (cellW + 8)
        const y = startY + row * (cellH + 8)
        const isFocal = node.focus || i === focal
        return (
          <g key={i}>
            <rect x={x} y={y} width={cellW} height={cellH} rx="8"
              fill={nodeColor(node, focal, i)} opacity={isFocal ? 0.9 : 0.6} />
            <text x={x + cellW / 2} y={y + cellH / 2 + 6} textAnchor="middle"
              fontSize={14} fontFamily="Inter, sans-serif" fill={FG} fontWeight={isFocal ? '600' : '400'}>
              {node.l}
            </text>
            {node.sub && (
              <text x={x + cellW / 2} y={y + cellH / 2 + 22} textAnchor="middle"
                fontSize={11} fontFamily="Inter, sans-serif" fill={MUTED_FG}>
                {node.sub}
              </text>
            )}
          </g>
        )
      })}
    </g>
  )
}

function AnatomyLayout({ spread }: { spread: Spread }) {
  const { nodes, focal } = spread
  const cx = 320, cy = 190, r = 120
  return (
    <g>
      <circle cx={cx} cy={cy} r="48" fill={PRIMARY} opacity={0.8} />
      <text x={cx} y={cy + 5} textAnchor="middle" fontSize={12} fontFamily="Inter, sans-serif" fill={FG}>
        {spread.title}
      </text>
      {nodes.map((node, i) => {
        const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2
        const nx = cx + r * Math.cos(angle)
        const ny = cy + r * Math.sin(angle)
        const isFocal = node.focus || i === focal
        return (
          <g key={i}>
            <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={MUTED_FG} strokeWidth="1" />
            <circle cx={nx} cy={ny} r={isFocal ? 38 : 30} fill={nodeColor(node, focal, i)} />
            <text x={nx} y={ny + 4} textAnchor="middle" fontSize={10} fontFamily="Inter, sans-serif" fill={FG} fontWeight="600">
              {node.l}
            </text>
          </g>
        )
      })}
    </g>
  )
}

export function SpreadView({ spread }: { spread: Spread }) {
  const renderInner = () => {
    switch (spread.kind) {
      case 'stats': return <StatsLayout spread={spread} />
      case 'scale': return <ScaleLayout spread={spread} />
      case 'timeline': return <TimelineLayout spread={spread} />
      case 'compare': return <CompareLayout spread={spread} />
      case 'flow': return <FlowLayout spread={spread} />
      case 'cycle': return <CycleLayout spread={spread} />
      case 'layers': return <LayersLayout spread={spread} />
      case 'tree': return <TreeLayout spread={spread} />
      case 'map': return <MapLayout spread={spread} />
      case 'anatomy': return <AnatomyLayout spread={spread} />
      default: return <AnatomyLayout spread={spread} />
    }
  }

  return (
    <svg viewBox="0 0 640 380" width="100%" height="auto" style={{ display: 'block' }}>
      <rect width="640" height="380" fill="transparent" />
      <text x="320" y="350" textAnchor="middle" fontSize={11} fontFamily="Inter, sans-serif" fill={MUTED_FG} opacity={0.5}>
        {spread.title}
      </text>
      {renderInner()}
    </svg>
  )
}
