"use client";

import { useMemo } from 'react';
import ReactFlow, { 
  Handle, 
  Position, 
  Background, 
  Controls,
  MarkerType
} from 'reactflow';
import 'reactflow/dist/style.css';
import { motion } from 'framer-motion';

// Custom Node Styling
const CustomNode = ({ data }: { data: { label: string } }) => {
  return (
    <motion.div 
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className="bg-slate-900 border-2 border-indigo-500 rounded-xl px-4 py-2 shadow-xl min-w-[120px] text-center"
    >
      <Handle type="target" position={Position.Top} className="bg-indigo-500! w-3! h-3!" />
      <div className="text-white font-bold text-sm">{data.label}</div>
      <Handle type="source" position={Position.Bottom} className="bg-indigo-500! w-3! h-3!" />
    </motion.div>
  );
};

const nodeTypes = {
  default: CustomNode,
};

interface LogicMapProps {
  nodes: Array<{ id: string; label: string; position: { x: number; y: number } }>;
  edges: Array<{ id: string; source: string; target: string }>;
}

export function LogicMap({ nodes: initialNodes, edges: initialEdges }: LogicMapProps) {
  // Convert friendly format to React Flow format
  const rfNodes = useMemo(() => initialNodes.map(n => ({
    id: n.id,
    type: 'default',
    data: { label: n.label },
    position: n.position,
  })), [initialNodes]);

  const rfEdges = useMemo(() => initialEdges.map(e => ({
    id: e.id,
    source: e.source,
    target: e.target,
    animated: true,
    style: { stroke: '#6366f1', strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#6366f1' },
  })), [initialEdges]);

  return (
    <div className="w-full h-[300px] bg-slate-950/50 rounded-xl overflow-hidden border border-white/10">
      <ReactFlow
        nodes={rfNodes}
        edges={rfEdges}
        nodeTypes={nodeTypes}
        fitView
        proOptions={{ hideAttribution: true }}
      >
        <Background gap={20} size={1} color="#334155" />
        <Controls position="bottom-right" className="bg-slate-800! border-slate-700! fill-white!" />
      </ReactFlow>
    </div>
  );
}
