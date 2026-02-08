
import React from 'react';
import { MonthResult } from '../types';
import { formatCurrency } from '../utils';

interface TableSectionProps {
  data: MonthResult[];
}

const TableSection: React.FC<TableSectionProps> = ({ data }) => {
  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200 mt-8 shadow-sm">
      <h3 className="text-xl font-bold text-[#8b0000] mb-6 text-center">Tabela de Evolução</h3>
      <div className="overflow-x-auto custom-scrollbar max-h-[500px]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-100 text-gray-700">
              <th className="px-4 py-3 border-b border-gray-200 font-semibold text-sm">Mês</th>
              <th className="px-4 py-3 border-b border-gray-200 font-semibold text-sm">Juros</th>
              <th className="px-4 py-3 border-b border-gray-200 font-semibold text-sm">Total Investido</th>
              <th className="px-4 py-3 border-b border-gray-200 font-semibold text-sm">Total Juros</th>
              <th className="px-4 py-3 border-b border-gray-200 font-semibold text-sm">Total Acumulado</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.month} className="hover:bg-slate-50 transition-colors border-b border-gray-100">
                <td className="px-4 py-3 text-sm text-gray-600">{row.month}</td>
                <td className="px-4 py-3 text-sm font-medium text-green-600">{formatCurrency(row.interest)}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{formatCurrency(row.totalInvested)}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{formatCurrency(row.totalInterest)}</td>
                <td className="px-4 py-3 text-sm font-bold text-gray-800">{formatCurrency(row.totalAccumulated)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TableSection;
