
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { MonthResult } from '../types';
import { formatCurrency } from '../utils';

interface ChartSectionProps {
  data: MonthResult[];
}

const ChartSection: React.FC<ChartSectionProps> = ({ data }) => {
  // Filter data to show fewer points for better readability if period is long
  const filteredData = data.filter((_, index) => {
    if (data.length <= 12) return true;
    if (data.length <= 60) return index % 3 === 0 || index === data.length - 1;
    return index % 12 === 0 || index === data.length - 1;
  });

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200 mt-8 shadow-sm">
      <h3 className="text-xl font-bold text-[#8b0000] mb-6 text-center">Gráfico de Evolução</h3>
      <div className="h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient id="colorAccumulated" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b0000" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#8b0000" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#000000" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#000000" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis 
              dataKey="month" 
              label={{ value: 'Tempo (Meses)', position: 'insideBottom', offset: -5 }} 
              tick={{fontSize: 12}}
            />
            <YAxis 
              tickFormatter={(val) => `R$ ${val >= 1000 ? (val/1000).toFixed(0) + 'k' : val}`}
              tick={{fontSize: 12}}
            />
            <Tooltip 
              formatter={(value: number) => formatCurrency(value)}
              labelFormatter={(label) => `Mês ${label}`}
            />
            <Legend verticalAlign="top" height={36}/>
            <Area 
              name="Total Acumulado" 
              type="monotone" 
              dataKey="totalAccumulated" 
              stroke="#8b0000" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorAccumulated)" 
              dot={{ r: 4, fill: '#8b0000', strokeWidth: 2, stroke: '#fff' }}
              activeDot={{ r: 6 }}
            />
            <Area 
              name="Valor Investido" 
              type="monotone" 
              dataKey="totalInvested" 
              stroke="#000000" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorInvested)"
              dot={{ r: 3, fill: '#000', strokeWidth: 1, stroke: '#fff' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChartSection;
