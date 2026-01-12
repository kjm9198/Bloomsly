"use client";

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { DraggableDataBox } from './interactive/draggable-data-box';
import { DataPainter } from './interactive/data-painter';
import { BackpackBuilder } from './interactive/backpack-builder';
import { UnbreakableBox } from './interactive/unbreakable-box';
import { MagicFilingCabinet } from './interactive/magic-filing-cabinet';

interface DataVisualizerProps {
  type: "chart" | "console" | "value" | "playground-box" | "playground-painter" | "playground-backpack" | "playground-tuple" | "playground-sql";
  data: unknown;
  onComplete?: () => void;
}

interface ChartDataPoint {
  name: string;
  value: number;
}

interface ValueData {
  label: string;
  value: string;
}

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 border border-indigo-500 rounded-lg p-3 shadow-xl">
        <p className="text-slate-300 text-xs mb-1">{label}</p>
        <p className="text-white font-bold text-sm">
          {payload[0].value} <span className="text-indigo-400">units</span>
        </p>
      </div>
    );
  }
  return null;
};

export function DataVisualizer({ type, data, onComplete }: DataVisualizerProps) {
  if (type === "playground-box") {
    return <DraggableDataBox />;
  }

  if (type === "playground-painter") {
    return <DataPainter />;
  }
  
  if (type === "playground-backpack") {
    return <BackpackBuilder />;
  }

  if (type === "playground-tuple") {
    return (
      <UnbreakableBox 
        onViolation={() => {}} 
      />
    );
  }

  if (type === "playground-sql") {
    return <MagicFilingCabinet onComplete={onComplete} />;
  }

  if (type === "value") {
    const valueData = data as ValueData;
    // Single Value Box
    return (
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        key={JSON.stringify(data)}
        className="w-full h-[300px] bg-slate-950 rounded-xl flex items-center justify-center border border-white/10"
      >
        <div className="text-center">
          <div className="text-slate-400 font-mono mb-2 text-sm">{valueData.label} =</div>
          <motion.div 
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            className="text-4xl font-bold text-indigo-400 font-mono bg-indigo-500/10 px-6 py-4 rounded-xl border border-indigo-500/30"
          >
            &quot;{valueData.value}&quot;
          </motion.div>
        </div>
      </motion.div>
    );
  }

  if (type === "chart") {
    const chartData = data as ChartDataPoint[];
    return (
      <div className="w-full h-[300px] bg-slate-950 rounded-xl p-4 border border-white/10">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis 
              dataKey="name" 
              stroke="#64748b" 
              fontSize={12} 
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="#64748b" 
              fontSize={12} 
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="#6366f1" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorValue)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return null;
}
