import React, { useState, useMemo, useEffect } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Line, ComposedChart, Legend } from 'recharts';
import { generateData, fitPolynomial, calculateRMS } from '../utils/math';

const PolynomialDemo: React.FC = () => {
  const [M, setM] = useState(3);
  const [N, setN] = useState(10);
  const [lnLambda, setLnLambda] = useState<number | null>(null); // null means no regularization
  const [useRegularization, setUseRegularization] = useState(false);

  // Generate training data only when N changes
  const trainingData = useMemo(() => generateData(N, 0.25), [N]);
  
  // Generate test data (fixed size)
  const testData = useMemo(() => generateData(100, 0.25), []);

  // Calculate curve
  const { curveData, trainRMS, testRMS, weights } = useMemo(() => {
    const lambdaVal = useRegularization ? (lnLambda ?? -18) : null;
    const predictFn = fitPolynomial(trainingData, M, lambdaVal);

    const curvePoints = [];
    for (let i = 0; i <= 100; i++) {
      const x = i / 100;
      curvePoints.push({
        x,
        yReal: Math.sin(2 * Math.PI * x),
        yPred: predictFn(x)
      });
    }

    return {
      curveData: curvePoints,
      trainRMS: calculateRMS(trainingData, predictFn),
      testRMS: calculateRMS(testData, predictFn),
      weights: predictFn
    };
  }, [M, trainingData, testData, lnLambda, useRegularization]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 my-6">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-1 h-[400px]">
          <h3 className="text-sm font-semibold text-slate-500 mb-2 uppercase tracking-wide text-center">
            多项式拟合可视化 (Polynomial Fit)
          </h3>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="x" type="number" domain={[0, 1]} name="x" tickCount={6} />
              <YAxis domain={[-1.5, 1.5]} name="t" tickCount={6} />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Legend verticalAlign="top" height={36}/>
              
              {/* The underlying true function sin(2pi*x) */}
              <Line 
                data={curveData} 
                dataKey="yReal" 
                stroke="#22c55e" 
                strokeWidth={2} 
                dot={false} 
                name="True Function sin(2πx)" 
                isAnimationActive={false}
              />
              
              {/* The learned polynomial */}
              <Line 
                data={curveData} 
                dataKey="yPred" 
                stroke="#ef4444" 
                strokeWidth={2} 
                dot={false} 
                name={`Model (M=${M})`}
                isAnimationActive={false}
              />

              {/* Training points */}
              <Scatter 
                data={trainingData} 
                name="Training Data" 
                fill="#3b82f6" 
                shape="circle"
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="w-full md:w-80 flex flex-col gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                多项式阶数 M = {M}
              </label>
              <input 
                type="range" min="0" max="15" value={M} 
                onChange={(e) => setM(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <p className="text-xs text-slate-500 mt-1">
                低 M 欠拟合，高 M 过拟合。
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                训练样本数 N = {N}
              </label>
              <input 
                type="range" min="3" max="50" value={N} 
                onChange={(e) => setN(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-slate-700">启用正则化</label>
                <input 
                  type="checkbox" 
                  checked={useRegularization}
                  onChange={(e) => setUseRegularization(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
              </div>
              
              <div className={useRegularization ? 'opacity-100' : 'opacity-40 pointer-events-none'}>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  ln λ = {lnLambda ?? -18}
                </label>
                <input 
                  type="range" min="-30" max="0" value={lnLambda ?? -18} 
                  onChange={(e) => setLnLambda(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                />
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
            <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">{'Error Analysis ($E_{RMS}$)'}</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-slate-500">Training</div>
                <div className="text-lg font-mono font-bold text-blue-600">{trainRMS.toFixed(3)}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Test</div>
                <div className={`text-lg font-mono font-bold ${testRMS > 1 ? 'text-red-500' : 'text-green-600'}`}>
                  {testRMS.toFixed(3)}
                </div>
              </div>
            </div>
            {testRMS > trainRMS * 2 && trainRMS < 0.2 && (
              <div className="mt-2 text-xs text-red-500 font-medium">⚠️ 检测到过拟合 (Overfitting)</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PolynomialDemo;