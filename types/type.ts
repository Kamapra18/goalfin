// types/index.ts

export interface Category {
  id: string;
  name: string;
  icon: string;
  type: "income" | "expense";
  color: string;
  is_default: boolean;
  created_at: string;
}

export interface Goal {
  id: string;
  user_id: string;
  name: string;
  target_amount: number;
  current_amount: number;
  is_completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  category_id: string | null;
  goal_id: string | null;
  amount: number;
  type: "income" | "expense";
  date: string;
  note: string | null;
  created_at: string;
  category?: Category;
  goal?: Goal;
}

// Summary types
export interface BalanceSummary {
  user_id: string;
  total_income: number;
  total_expense: number;
  balance: number;
}

export interface MonthlySummary {
  user_id: string;
  month: string;
  monthly_income: number;
  monthly_expense: number;
}

// Form Data Types
export interface TransactionFormData {
  amount: number;
  type: "income" | "expense";
  category_id: string;
  goal_id?: string | null;
  date: string;
  note?: string | null;
}

export interface GoalFormData {
  name: string;
  target_amount: number;
}

export interface GoalUpdateData {
  name?: string;
  target_amount?: number;
  current_amount?: number;
  is_completed?: boolean;
}

// Chart Data Types
export interface CategoryChartData {
  name: string;
  value: number;
  color: string;
}

export interface MonthlyChartData {
  month: string;
  income: number;
  expense: number;
}
