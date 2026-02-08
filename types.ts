
export enum InterestType {
  ANNUAL = 'annual',
  MONTHLY = 'monthly'
}

export enum PeriodType {
  YEARS = 'years',
  MONTHS = 'months'
}

export interface SimulationInputs {
  initialValue: number;
  monthlyValue: number;
  interestRate: number;
  interestType: InterestType;
  period: number;
  periodType: PeriodType;
}

export interface MonthResult {
  month: number;
  interest: number;
  totalInvested: number;
  totalInterest: number;
  totalAccumulated: number;
}

export interface SimulationResult {
  totalFinal: number;
  totalInvested: number;
  totalInterest: number;
  months: MonthResult[];
}
