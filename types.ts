export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE'
}

export enum Category {
  FOOD = '餐飲',
  TRANSPORT = '交通',
  SHOPPING = '購物',
  HOUSING = '居住',
  ENTERTAINMENT = '娛樂',
  MEDICAL = '醫療',
  SALARY = '薪資',
  INVESTMENT = '投資',
  OTHER = '其他'
}

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: Category | string;
  date: string; // ISO string YYYY-MM-DD
  note: string;
}

export interface DailySummary {
  date: string;
  income: number;
  expense: number;
}

export interface CategorySummary {
  name: string;
  value: number;
}
