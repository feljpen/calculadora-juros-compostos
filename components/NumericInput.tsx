
import React from 'react';

interface NumericInputProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  prefix?: string;
  suffix?: React.ReactNode;
  placeholder?: string;
  isCurrency?: boolean;
}

const NumericInput: React.FC<NumericInputProps> = ({ 
  label, 
  value, 
  onChange, 
  prefix, 
  suffix, 
  placeholder,
  isCurrency 
}) => {
  
  const formatCurrencyValue = (raw: string) => {
    // Remove tudo que não for dígito
    const digits = raw.replace(/\D/g, '');
    if (!digits) return '';
    
    // Converte para número e divide por 100 para ter as casas decimais
    const amount = parseInt(digits, 10) / 100;
    
    // Formata para o padrão brasileiro: 1.000,00
    return new Intl.NumberFormat('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;

    if (isCurrency) {
      // Para campos de moeda, aplicamos a máscara automática
      const formatted = formatCurrencyValue(val);
      onChange(formatted);
    } else {
      // Para outros campos (taxa, período), permitimos números e uma única vírgula
      val = val.replace(/[^0-9,]/g, '');
      const parts = val.split(',');
      if (parts.length > 2) {
        val = parts[0] + ',' + parts.slice(1).join('');
      }
      onChange(val);
    }
  };

  return (
    <div className="flex flex-col w-full">
      <label className="text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
      <div className="relative flex items-center border border-gray-300 rounded-lg bg-white overflow-hidden focus-within:ring-2 focus-within:ring-[#8b0000] focus-within:border-transparent transition-all shadow-sm">
        {prefix && (
          <div className="bg-gray-50 px-4 py-2.5 border-r border-gray-200 text-gray-500 text-sm font-bold flex items-center justify-center min-w-[50px]">
            {prefix}
          </div>
        )}
        <input
          type="text"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          className="flex-1 px-4 py-2.5 outline-none text-gray-900 text-lg font-medium bg-white w-full"
        />
        {suffix && (
          <div className="border-l border-gray-200 bg-gray-50 h-full flex items-center">
            {suffix}
          </div>
        )}
      </div>
    </div>
  );
};

export default NumericInput;
