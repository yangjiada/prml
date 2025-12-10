import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Label } from 'recharts';

const CurseDemo: React.FC = () => {
  const [epsilon, setEpsilon] = useState(0.1);

  const data = React.useMemo(() => {
    const points = [];
    // Calculate volume fraction of hypersphere shell for D = 1 to 20
    // Volume fraction = 1 - (1 - epsilon)^D
    for (let D = 1; D <= 20; D++) {
      points.push({
        D,
        fraction: 1 - Math.pow(1 - epsilon, D)
      });
    }
    return points;
  }, [epsilon]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 my-6">
      <div className="flex flex-col gap-6">
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
          维度灾难：超球壳体积分数 (Volume of Hypersphere Shell)
        </h3>
        <p className="text-sm text-slate-600">
          随着维度 <span className="math-font font-bold">D</span> 的增加，大部分体积集中在球体表面附近的薄壳 <span className="math-font">ε</span> 中。
        </p>

        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 25 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="D" label={{ value: 'Dimension (D)', position: 'insideBottom', offset: -10 }} />
              <YAxis label={{ value: 'Volume Fraction', angle: -90, position: 'insideLeft' }} domain={[0, 1]} />
              <Tooltip 
                 formatter={(value: number) => value.toFixed(4)}
                 labelFormatter={(label) => `Dimension: ${label}`}
              />
              <Line 
                type="monotone" 
                dataKey="fraction" 
                stroke="#8b5cf6" 
                strokeWidth={3} 
                dot={{ r: 4, fill: '#8b5cf6' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-lg">
          <label className="text-sm font-medium text-slate-700 whitespace-nowrap math-font">
            Shell Thickness ε = {epsilon}
          </label>
          <input 
            type="range" min="0.01" max="0.5" step="0.01" value={epsilon} 
            onChange={(e) => setEpsilon(parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
          />
        </div>
      </div>
    </div>
  );
};

export default CurseDemo;