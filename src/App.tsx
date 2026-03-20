import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';

const targetPresets = [
  { name: 'ศูนย์ยา', target: 450000 },
  { name: 'XXL', target: 300000 },
  { name: 'XL', target: 150000 },
  { name: 'L', target: 90000 },
  { name: 'M', target: 60000 },
  { name: 'S', target: 30000 },
];

export default function App() {
  const [branchName, setBranchName] = useState('สรุปยอดขายสินค้า');
  const [selectedPreset, setSelectedPreset] = useState(targetPresets[3]);
  
  const [products, setProducts] = useState([
    { id: 'p1', name: '339618 hof pro hmb', actual: 0 },
    { id: 'p2', name: '332647 Effer zinc+vit c', actual: 0 },
    { id: 'p3', name: '338854 FN goodnight', actual: 0 },
    { id: 'p4', name: '344656 Fitaday mag', actual: 0 },
    { id: 'p5', name: '344564 FN multi silver', actual: 0 },
    { id: 'p6', name: '311928 Penlol', actual: 0 },
  ]);

  const handleActualUpdate = (id: string, value: string) => {
    const numValue = parseFloat(value) || 0;
    setProducts(products.map(p => p.id === id ? { ...p, actual: numValue } : p));
  };

  const totalActual = products.reduce((sum, p) => sum + p.actual, 0);
  const globalTarget = selectedPreset.target;
  const percentAchieved = ((totalActual / globalTarget) * 100).toFixed(1);
  const avgTargetPerItem = globalTarget / products.length;

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto', fontFamily: 'sans-serif', backgroundColor: '#fff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
        <input 
          style={{ fontSize: '20px', fontWeight: 'bold', border: 'none', borderBottom: '1px solid #ddd', outline: 'none', width: '250px' }}
          value={branchName}
          onChange={(e) => setBranchName(e.target.value)}
        />
        <select 
          style={{ padding: '8px', borderRadius: '8px', border: '2px solid #ff4d4f', fontWeight: 'bold' }}
          value={selectedPreset.name} 
          onChange={(e) => {
            const preset = targetPresets.find(p => p.name === e.target.value);
            if (preset) setSelectedPreset(preset);
          }}
        >
          {targetPresets.map(p => <option key={p.name} value={p.name}>{p.name} ({p.target.toLocaleString()})</option>)}
        </select>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
        {/* Summary Card */}
        <div style={{ background: '#1e293b', color: '#fff', padding: '20px', borderRadius: '12px', textAlign: 'center' }}>
          <div style={{ fontSize: '14px', opacity: 0.8 }}>ยอดรวม Actual vs Target</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{totalActual.toLocaleString()} / {globalTarget.toLocaleString()}</div>
          <div style={{ color: '#52c41a', fontSize: '18px', fontWeight: 'bold' }}>บรรลุเป้าหมาย {percentAchieved}%</div>
        </div>

        {/* Chart Section */}
        <div style={{ height: '400px', background: '#f8fafc', padding: '15px', borderRadius: '12px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={products} margin={{ bottom: 60, top: 20 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" angle={-25} textAnchor="end" interval={0} height={80} style={{ fontSize: '10px' }} />
              <YAxis style={{ fontSize: '10px' }} />
              <Tooltip formatter={(value: any) => [value.toLocaleString(), 'Actual']} />
              <Bar dataKey="actual" radius={[4, 4, 0, 0]}>
                {products.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.actual >= avgTargetPerItem ? '#52c41a' : '#3b82f6'} />
                ))}
              </Bar>
              <ReferenceLine y={avgTargetPerItem} stroke="#ff4d4f" strokeDasharray="3 3" label={{ value: 'Target', position: 'right', fill: '#ff4d4f', fontSize: 10 }} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Input Section */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '10px' }}>
          {products.map(p => (
            <div key={p.id} style={{ background: '#fff', padding: '10px', borderRadius: '8px', border: '1px solid #eee' }}>
              <div style={{ fontSize: '10px', color: '#64748b', marginBottom: '5px', height: '25px', overflow: 'hidden' }}>{p.name}</div>
              <input 
                style={{ width: '100%', padding: '8px', borderRadius: '5px', border: '1px solid #ddd', boxSizing: 'border-box' }}
                type="number"
                placeholder="0"
                value={p.actual || ''}
                onChange={(e) => handleActualUpdate(p.id, e.target.value)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}