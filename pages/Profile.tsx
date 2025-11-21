import React from 'react';
import { useGameStore } from '../store/gameStore';
import { Card } from '../components/ui/Card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { AttributeId, Attribute } from '../types';

export const Profile: React.FC = () => {
  const { attributes, gold, lastDailyReset } = useGameStore();

  const data = (Object.values(attributes) as Attribute[]).map(attr => ({
    name: attr.id,
    level: attr.level,
    color: attr.id === AttributeId.STR ? '#ef4444' 
           : attr.id === AttributeId.INT ? '#3b82f6'
           : attr.id === AttributeId.WILL ? '#eab308'
           : '#a855f7'
  }));

  const totalLevel = data.reduce((acc, curr) => acc + curr.level, 0);

  return (
    <div className="space-y-6 animate-in zoom-in-95 duration-500">
      <h2 className="text-2xl font-bold flex items-center">
        <span className="w-1.5 h-8 bg-yellow-500 rounded-full mr-3"></span>
        Adventurer Profile
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="flex flex-col items-center justify-center py-6 bg-gradient-to-br from-gray-800 to-gray-900">
          <span className="text-gray-400 text-sm uppercase tracking-widest font-bold mb-1">Total Level</span>
          <span className="text-5xl font-black text-white">{totalLevel}</span>
        </Card>
        <Card className="flex flex-col items-center justify-center py-6 bg-gradient-to-br from-gray-800 to-gray-900">
          <span className="text-gray-400 text-sm uppercase tracking-widest font-bold mb-1">Net Worth</span>
          <span className="text-5xl font-black text-yellow-500">{gold}</span>
        </Card>
        <Card className="flex flex-col items-center justify-center py-6 bg-gradient-to-br from-gray-800 to-gray-900">
          <span className="text-gray-400 text-sm uppercase tracking-widest font-bold mb-1">Member Since</span>
          <span className="text-lg font-bold text-gray-300">
             {new Date(lastDailyReset).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}
          </span>
        </Card>
      </div>

      <Card className="h-80 p-4 sm:p-6">
        <h3 className="text-lg font-bold mb-4 text-gray-300">Attribute Distribution</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ left: 0, right: 30 }}>
            <XAxis type="number" domain={[0, 10]} hide />
            <YAxis dataKey="name" type="category" stroke="#9ca3af" width={50} tick={{fontSize: 12, fontWeight: 'bold'}} />
            <Tooltip 
              cursor={{fill: 'rgba(255,255,255,0.05)'}}
              contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', color: '#f3f4f6' }}
            />
            <Bar dataKey="level" radius={[0, 4, 4, 0]} barSize={30}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
};