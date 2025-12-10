import React, { useState, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { normalDistribution } from '../utils/math';

const DistributionDemo: React.FC = () => {
  const [mu, setMu] = useState(0);
  const [sigma, setSigma] = useState(1);

  const data = useMemo(() => {
    const points = [];
    const start = -5;
    const end = 5;
    const steps = 100;
    
    for (let i = 0; i <= steps; i++) {
      const x = start + (end - start) * (i / steps);
      points.push({
        x: parseFloat(x.toFixed(2)),
        y: normalDistribution(x, mu, sigma)
      });
    }
    return points;
  }, [mu, sigma]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 my-6">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-1 h-[300px]">
          <h3 className="text-sm font-semibold text-slate-500 mb-2 uppercase tracking-wide text-center">
            高斯分布 (Gaussian Distribution)
          </h3>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="x" type="number" domain={[-5, 5]} />
              <YAxis domain={[0, 'auto']} hide />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                itemStyle={{ color: '#ef4444' }}
              />
              <ReferenceLine x={mu} stroke="#64748b" strokeDasharray="3 3" />
              <Area 
                type="monotone" 
                dataKey="y" 
                stroke="#ef4444" 
                fill="#fee2e2" 
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        
        <div className="w-full md:w-64 flex flex-col justify-center gap-6">
           <div>
             <div className="flex justify-between mb-1">
               <label className="text-sm font-medium text-slate-700 math-font">μ (Mean)</label>
               <span className="text-sm text-slate-500">{mu}</span>
             </div>
             <input 
               type="range" min="-3" max="3" step="0.1" value={mu} 
               onChange={(e) => setMu(parseFloat(e.target.value))}
               className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-red-500"
             />
           </div>

           <div>
             <div className="flex justify-between mb-1">
               <label className="text-sm font-medium text-slate-700 math-font">σ (Std Dev)</label>
               <span className="text-sm text-slate-500">{sigma}</span>
             </div>
             <input 
               type="range" min="0.2" max="3" step="0.1" value={sigma} 
               onChange={(e) => setSigma(parseFloat(e.target.value))}
               className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-red-500"
             />
           </div>

           <div className="text-xs text-slate-500 italic mt-2">
             <p className="math-font text-center">
               N(x | μ, σ²) = (2πσ²)⁻½ exp{'{'}-½(x-μ)²/σ²{'}'}
             </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default DistributionDemo;