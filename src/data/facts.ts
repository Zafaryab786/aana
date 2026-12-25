import { FACTS_PART_1 } from './factsPart1';
import { FACTS_PART_2 } from './factsPart2';
import type { FinancialFact } from '../types/financial';

export const FINANCIAL_FACTS: FinancialFact[] = [...FACTS_PART_1, ...FACTS_PART_2];
