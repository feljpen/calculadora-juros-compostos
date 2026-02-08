
import { SimulationInputs, SimulationResult, InterestType, PeriodType, MonthResult } from './types';

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

export const parseBRL = (value: string): number => {
  const cleanValue = value.replace(/[^\d,]/g, '').replace(',', '.');
  return parseFloat(cleanValue) || 0;
};

export const calculateCompoundInterest = (inputs: SimulationInputs): SimulationResult => {
  const { initialValue, monthlyValue, interestRate, interestType, period, periodType } = inputs;

  // Convert period to months
  const totalMonths = periodType === PeriodType.YEARS ? period * 12 : period;

  // Convert interest rate to monthly decimal
  let monthlyRate: number;
  if (interestType === InterestType.ANNUAL) {
    // i_monthly = (1 + i_annual)^(1/12) - 1
    monthlyRate = Math.pow(1 + interestRate / 100, 1 / 12) - 1;
  } else {
    monthlyRate = interestRate / 100;
  }

  const months: MonthResult[] = [];
  let currentAccumulated = initialValue;
  let totalInvested = initialValue;
  let totalInterest = 0;

  // Month 0 calculation (Initial setup)
  months.push({
    month: 0,
    interest: 0,
    totalInvested: initialValue,
    totalInterest: 0,
    totalAccumulated: initialValue
  });

  for (let m = 1; m <= totalMonths; m++) {
    const interestOfMonth = currentAccumulated * monthlyRate;
    currentAccumulated += interestOfMonth + monthlyValue;
    totalInvested += monthlyValue;
    totalInterest += interestOfMonth;

    months.push({
      month: m,
      interest: interestOfMonth,
      totalInvested: totalInvested,
      totalInterest: totalInterest,
      totalAccumulated: currentAccumulated
    });
  }

  return {
    totalFinal: currentAccumulated,
    totalInvested: totalInvested,
    totalInterest: totalInterest,
    months
  };
};
