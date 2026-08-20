import React from 'react';

interface TimeSeriesChartProps {
  data: number[];
  timeUnit?: string;
  height?: number;
}

export const TimeSeriesChart: React.FC<TimeSeriesChartProps> = ({ 
  data, 
  timeUnit = 'Periods',
  height = 140 
}) => {
  if (!data || data.length === 0) return null;

  const minVal = Math.min(...data);
  const maxVal = Math.max(...data, 1);
  const paddingY = 20;
  const paddingX = 24;
  const width = 460;
  const effectiveHeight = height - paddingY * 2;
  const effectiveWidth = width - paddingX * 2;

  // Calculate points
  const points = data.map((val, idx) => {
    const x = paddingX + (idx / Math.max(data.length - 1, 1)) * effectiveWidth;
    const y = height - paddingY - ((val - minVal) / Math.max(maxVal - minVal, 1)) * effectiveHeight;
    return { x, y, val };
  });

  const pathString = points.reduce((acc, pt, idx) => {
    return idx === 0 ? `M ${pt.x},${pt.y}` : `${acc} L ${pt.x},${pt.y}`;
  }, '');

  // Fill path for area
  const areaString = `${pathString} L ${points[points.length - 1].x},${height - paddingY} L ${points[0].x},${height - paddingY} Z`;

  return (
    <div className="w-full bg-slate-50 rounded-xl p-3.5 border border-slate-200">
      <div className="flex items-center justify-between text-xs text-slate-500 mb-2 px-1">
        <span className="font-bold uppercase tracking-wider text-slate-700">Mention Velocity Curve</span>
        <span>Peak: <strong className="text-indigo-600 font-bold">{maxVal.toLocaleString()}</strong> mentions</span>
      </div>
      <div className="relative w-full overflow-hidden">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          <line x1={paddingX} y1={height - paddingY} x2={width - paddingX} y2={height - paddingY} stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 3" />
          <line x1={paddingX} y1={paddingY} x2={width - paddingX} y2={paddingY} stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 3" />

          {/* Area fill */}
          <path d={areaString} fill="url(#chartGradient)" />

          {/* Main Line */}
          <path d={pathString} fill="none" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

          {/* Point dots */}
          {points.map((pt, idx) => {
            const isLatest = idx === points.length - 1;
            return (
              <g key={idx}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isLatest ? 5.5 : 3.5}
                  fill={isLatest ? '#10B981' : '#4F46E5'}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <text
                  x={pt.x}
                  y={pt.y - 8}
                  textAnchor="middle"
                  fill={isLatest ? '#059669' : '#475569'}
                  fontSize="10"
                  fontWeight={isLatest ? '700' : '600'}
                >
                  {pt.val >= 1000 ? `${(pt.val / 1000).toFixed(1)}k` : pt.val}
                </text>
                <text
                  x={pt.x}
                  y={height - 4}
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="9"
                  fontWeight="500"
                >
                  {timeUnit === 'Weeks' ? `W${idx + 1}` : timeUnit === 'Days' ? `D${idx + 1}` : `T${idx + 1}`}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};
