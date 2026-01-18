'use client';

import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface GradientDataPoint {
  timestep: number;
  gradient: number;
  logGradient: number;
}

const RNNVanishingGradient = () => {
  const [sequenceLength, setSequenceLength] = useState(20);
  const [activationFunc, setActivationFunc] = useState<'tanh' | 'sigmoid' | 'relu'>('tanh');
  const [weightScale, setWeightScale] = useState(0.5);
  const [gradientData, setGradientData] = useState<GradientDataPoint[]>([]);

  // Simulate gradient computation through time
  const computeGradients = (seqLen: number, activation: string, weight: number): GradientDataPoint[] => {
    const data = [];
    let gradient = 1.0; // Start with gradient of 1 at output
    
    for (let t = seqLen - 1; t >= 0; t--) {
      // Simulate gradient of activation function
      let activationGrad;
      if (activation === 'tanh') {
        // tanh derivative is (1 - tanh^2(x)), typically around 0.4-0.8
        activationGrad = 0.6 + Math.random() * 0.2;
      } else if (activation === 'sigmoid') {
        // sigmoid derivative is σ(x)(1-σ(x)), max is 0.25
        activationGrad = 0.15 + Math.random() * 0.1;
      } else {
        // ReLU
        activationGrad = 1.0;
      }
      
      // Gradient flows back: gradient *= weight * activation_derivative
      gradient *= weight * activationGrad;
      
      data.push({
        timestep: seqLen - t,
        gradient: Math.abs(gradient),
        logGradient: Math.log10(Math.abs(gradient) + 1e-10)
      });
      
      // Stop if gradient becomes too small
      if (Math.abs(gradient) < 1e-10) {
        gradient = 1e-10;
      }
    }
    
    return data.reverse();
  };

  useEffect(() => {
    const data = computeGradients(sequenceLength, activationFunc, weightScale);
    setGradientData(data);
  }, [sequenceLength, activationFunc, weightScale]);

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl shadow-lg">
      <h1 className="text-3xl font-bold mb-2 text-slate-800">RNN Vanishing Gradient Problem Visualization</h1>
      <p className="text-slate-600 mb-6">
        Watch how gradients exponentially decay as they backpropagate through time
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Sequence Length: {sequenceLength}
          </label>
          <input
            type="range"
            min="5"
            max="50"
            value={sequenceLength}
            onChange={(e) => setSequenceLength(Number(e.target.value))}
            className="w-full"
          />
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Activation Function
          </label>
          <select
            value={activationFunc}
            onChange={(e) => setActivationFunc(e.target.value as 'tanh' | 'sigmoid' | 'relu')}
            className="w-full p-2 border border-slate-300 rounded"
          >
            <option value="tanh">tanh (typical)</option>
            <option value="sigmoid">sigmoid (worse)</option>
            <option value="relu">ReLU (better)</option>
          </select>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Weight Scale: {weightScale.toFixed(2)}
          </label>
          <input
            type="range"
            min="0.1"
            max="1.5"
            step="0.1"
            value={weightScale}
            onChange={(e) => setWeightScale(Number(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <h2 className="text-xl font-semibold mb-4 text-slate-800">Gradient Magnitude Over Time</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={gradientData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="timestep" 
              label={{ value: 'Timestep (backpropagating from end)', position: 'insideBottom', offset: -5 }}
            />
            <YAxis 
              label={{ value: 'Gradient Magnitude (log scale)', angle: -90, position: 'insideLeft' }}
              scale="log"
              domain={['auto', 'auto']}
            />
            <Tooltip formatter={(value: number | string | undefined) => {
              if (typeof value === 'number') {
                return value.toExponential(2);
              }
              return value ?? '';
            }} />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="gradient" 
              stroke="#ef4444" 
              strokeWidth={2}
              dot={false}
              name="Gradient"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-red-50 p-4 rounded-lg border border-red-200">
          <h3 className="font-semibold text-red-800 mb-1">Initial Gradient</h3>
          <p className="text-2xl font-bold text-red-600">
            {gradientData[0]?.gradient.toFixed(4) || '1.0000'}
          </p>
        </div>
        
        <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
          <h3 className="font-semibold text-orange-800 mb-1">Final Gradient</h3>
          <p className="text-2xl font-bold text-orange-600">
            {gradientData[gradientData.length - 1]?.gradient.toExponential(2) || '0'}
          </p>
        </div>
        
        <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
          <h3 className="font-semibold text-purple-800 mb-1">Decay Ratio</h3>
          <p className="text-2xl font-bold text-purple-600">
            {gradientData.length > 0 
              ? (gradientData[gradientData.length - 1].gradient / gradientData[0].gradient).toExponential(2)
              : '0'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default RNNVanishingGradient;
