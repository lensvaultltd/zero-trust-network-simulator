import React, { useState } from 'react';
import { Shield, ShieldAlert, Lock, Server } from 'lucide-react';

export default function App() {
  const [role, setRole] = useState('contractor');
  
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <Shield className="text-emerald-500 w-8 h-8"/>
        Zero Trust Network Simulator
      </h1>
      
      <div className="flex gap-8">
        {/* Controls */}
        <div className="w-1/3 bg-slate-800 p-6 rounded-lg border border-slate-700">
          <h2 className="text-xl font-bold mb-4">Identity Context</h2>
          <label className="block mb-2 text-slate-400">Assume Role:</label>
          <select 
            className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white mb-6"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="contractor">Contractor (Low Privilege)</option>
            <option value="employee">Employee (Medium Privilege)</option>
            <option value="admin">Administrator (High Privilege)</option>
          </select>
          <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-4 rounded">
            Simulate Traffic
          </button>
        </div>

        {/* Network Graph */}
        <div className="w-2/3 bg-slate-800 p-6 rounded-lg border border-slate-700">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Server /> Network Segmentation</h2>
          <div className="space-y-4">
            
            <div className="flex items-center justify-between p-4 bg-slate-900 rounded border border-slate-700">
              <span className="font-mono">/frontend</span>
              <span className="text-emerald-500 font-bold flex items-center gap-1"><Lock className="w-4 h-4"/> ALLOWED (by OPA)</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-900 rounded border border-slate-700">
              <span className="font-mono">/billing</span>
              {role === 'contractor' ? 
                <span className="text-red-500 font-bold flex items-center gap-1"><ShieldAlert className="w-4 h-4"/> DENIED (by OPA)</span> :
                <span className="text-emerald-500 font-bold flex items-center gap-1"><Lock className="w-4 h-4"/> ALLOWED (by OPA)</span>
              }
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-900 rounded border border-slate-700">
              <span className="font-mono">/vault</span>
              {role === 'admin' ? 
                <span className="text-emerald-500 font-bold flex items-center gap-1"><Lock className="w-4 h-4"/> ALLOWED (by OPA)</span> :
                <span className="text-red-500 font-bold flex items-center gap-1"><ShieldAlert className="w-4 h-4"/> DENIED (by OPA)</span>
              }
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
