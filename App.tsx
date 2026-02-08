
import React, { useState, useCallback } from 'react';
import { InterestType, PeriodType, SimulationInputs, SimulationResult } from './types';
import { calculateCompoundInterest, formatCurrency, parseBRL } from './utils';
import NumericInput from './components/NumericInput';
import ChartSection from './components/ChartSection';
import TableSection from './components/TableSection';
import ExplanationSection from './components/ExplanationSection';

const App: React.FC = () => {
  // Inicializamos com valores padrão formatados
  const [initialValueStr, setInitialValueStr] = useState('1.000,00');
  const [monthlyValueStr, setMonthlyValueStr] = useState('1.000,00');
  const [interestRateStr, setInterestRateStr] = useState('8');
  const [periodStr, setPeriodStr] = useState('20');
  
  const [interestType, setInterestType] = useState<InterestType>(InterestType.ANNUAL);
  const [periodType, setPeriodType] = useState<PeriodType>(PeriodType.YEARS);
  
  const [results, setResults] = useState<SimulationResult | null>(null);

  const handleCalculate = useCallback(() => {
    const inputs: SimulationInputs = {
      initialValue: parseBRL(initialValueStr),
      monthlyValue: parseBRL(monthlyValueStr),
      interestRate: parseBRL(interestRateStr),
      interestType,
      period: parseInt(periodStr) || 0,
      periodType,
    };

    const calculation = calculateCompoundInterest(inputs);
    setResults(calculation);
  }, [initialValueStr, monthlyValueStr, interestRateStr, interestType, periodStr, periodType]);

  const handleClear = () => {
    setInitialValueStr('');
    setMonthlyValueStr('');
    setInterestRateStr('');
    setPeriodStr('');
    setResults(null);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-20 text-gray-900">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 py-10 mb-8 text-center shadow-sm">
        <h1 className="text-3xl md:text-5xl font-black text-[#8b0000] tracking-tight">Simulador de Juros Compostos</h1>
        <p className="text-gray-500 mt-3 font-medium text-lg">Acompanhe o crescimento do seu patrimônio em tempo real.</p>
      </header>

      <main className="max-w-6xl mx-auto px-4">
        {/* Simulator Form */}
        <section className="bg-white p-6 md:p-12 rounded-3xl shadow-xl border border-gray-100 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            <NumericInput 
              label="Valor Inicial" 
              prefix="R$" 
              value={initialValueStr} 
              onChange={setInitialValueStr}
              placeholder="0,00"
              isCurrency={true}
            />
            <NumericInput 
              label="Valor Mensal" 
              prefix="R$" 
              value={monthlyValueStr} 
              onChange={setMonthlyValueStr}
              placeholder="0,00"
              isCurrency={true}
            />
            <NumericInput 
              label="Taxa de Juros" 
              prefix="%" 
              value={interestRateStr} 
              onChange={setInterestRateStr}
              placeholder="0,00"
              suffix={
                <select 
                  className="bg-gray-50 px-4 py-2.5 outline-none text-sm font-bold border-l border-gray-200 h-full cursor-pointer text-gray-700"
                  value={interestType}
                  onChange={(e) => setInterestType(e.target.value as InterestType)}
                >
                  <option value={InterestType.ANNUAL}>Anual</option>
                  <option value={InterestType.MONTHLY}>Mensal</option>
                </select>
              }
            />
            <NumericInput 
              label="Período" 
              value={periodStr} 
              onChange={setPeriodStr}
              placeholder="0"
              suffix={
                <select 
                  className="bg-gray-50 px-4 py-2.5 outline-none text-sm font-bold border-l border-gray-200 h-full cursor-pointer text-gray-700"
                  value={periodType}
                  onChange={(e) => setPeriodType(e.target.value as PeriodType)}
                >
                  <option value={PeriodType.YEARS}>Anos</option>
                  <option value={PeriodType.MONTHS}>Meses</option>
                </select>
              }
            />
          </div>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-gray-100 pt-10">
            <button 
              onClick={handleCalculate}
              className="w-full sm:w-auto px-12 py-4 bg-[#8b0000] text-white text-lg font-black rounded-xl shadow-lg hover:bg-[#6b0000] transition-all transform hover:scale-105 active:scale-95 focus:ring-4 focus:ring-red-200"
            >
              Calcular
            </button>
            <button 
              onClick={handleClear}
              className="text-gray-400 hover:text-[#8b0000] font-bold text-sm uppercase tracking-widest transition-colors"
            >
              Limpar Campos
            </button>
          </div>
        </section>

        {/* Results */}
        {results && (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
            <h2 className="text-3xl font-black text-gray-900 text-center">Resultados da Simulação</h2>
            
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-[#8b0000] text-white p-8 rounded-2xl shadow-xl transform transition-all hover:translate-y-[-4px]">
                <p className="text-xs font-bold opacity-70 uppercase tracking-widest mb-1">Valor Total Final</p>
                <h4 className="text-3xl md:text-4xl font-black">{formatCurrency(results.totalFinal)}</h4>
              </div>
              <div className="bg-white border border-gray-100 p-8 rounded-2xl shadow-lg transform transition-all hover:translate-y-[-4px]">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Valor Total Investido</p>
                <h4 className="text-3xl md:text-4xl font-black text-gray-800">{formatCurrency(results.totalInvested)}</h4>
              </div>
              <div className="bg-white border border-gray-100 p-8 rounded-2xl shadow-lg transform transition-all hover:translate-y-[-4px]">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total em Juros</p>
                <h4 className="text-3xl md:text-4xl font-black text-green-600">{formatCurrency(results.totalInterest)}</h4>
              </div>
            </div>

            <ChartSection data={results.months} />
            <TableSection data={results.months} />
          </div>
        )}

        <ExplanationSection />
      </main>

      {/* Footer */}
      <footer className="mt-24 py-12 bg-gray-900 text-gray-500 text-center px-4">
        <div className="max-w-6xl mx-auto border-t border-gray-800 pt-8">
          <p className="font-bold text-gray-400 mb-2">Simulador de Juros Compostos</p>
          <p className="text-sm">© {new Date().getFullYear()} — Ferramenta gratuita para fins educacionais.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
