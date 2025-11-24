import { Category, TransactionType } from './types';

export const EXPENSE_CATEGORIES = [
  Category.FOOD,
  Category.TRANSPORT,
  Category.SHOPPING,
  Category.HOUSING,
  Category.ENTERTAINMENT,
  Category.MEDICAL,
  Category.OTHER
];

export const INCOME_CATEGORIES = [
  Category.SALARY,
  Category.INVESTMENT,
  Category.OTHER
];

export const DEFAULT_CATEGORY_COLORS: Record<string, string> = {
  [Category.FOOD]: '#F59E0B', // Amber
  [Category.TRANSPORT]: '#3B82F6', // Blue
  [Category.SHOPPING]: '#EC4899', // Pink
  [Category.HOUSING]: '#8B5CF6', // Violet
  [Category.ENTERTAINMENT]: '#10B981', // Emerald
  [Category.MEDICAL]: '#EF4444', // Red
  [Category.SALARY]: '#10B981', // Emerald
  [Category.INVESTMENT]: '#6366F1', // Indigo
  [Category.OTHER]: '#6B7280', // Gray
};

export const APP_TITLE = "智匯記帳";
