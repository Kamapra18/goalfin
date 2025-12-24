import { supabase } from "@/lib/supabase";
import { Transaction, TransactionFormData } from "@/types/type";
import { useEffect, useState } from "react";

interface UseTransactionsOptions {
  userId: string;
  limit?: number;
  month?: string;
  type?: "income" | "expense";
  enabled?: boolean;
}

export function useTransactions(options: UseTransactionsOptions) {
  const { userId, limit, month, type } = options;
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (userId) {
      fetchTransactions();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, limit, month, type]);

  const fetchTransactions = async () => {
    try {
      setLoading(true);

      let query = supabase
        .from("transactions")
        .select(
          `
          *,
          category:categories(*),
          goal:goals(*)
        `
        )
        .eq("user_id", userId)
        .order("date", { ascending: false })
        .order("created_at", { ascending: false });

      if (month) {
        const startDate = `${month}-01`;
        const endDate = `${month}-31`;
        query = query.gte("date", startDate).lte("date", endDate);
      }

      if (type) {
        query = query.eq("type", type);
      }

      if (limit) {
        query = query.limit(limit);
      }

      const { data, error: fetchError } = await query;

      if (fetchError) throw fetchError;

      setTransactions((data as Transaction[]) || []);
      setError(null);
    } catch (err: any) {
      setError(err.message);
      console.error("Error fetching transactions:", err);
    } finally {
      setLoading(false);
    }
  };

  const addTransaction = async (transactionData: TransactionFormData) => {
    try {
      const { data, error: insertError } = await supabase
        .from("transactions")
        .insert([
          {
            amount: transactionData.amount,
            type: transactionData.type,
            category_id: transactionData.category_id,
            goal_id: transactionData.goal_id || null,
            date: transactionData.date,
            note: transactionData.note || null,
            user_id: userId,
          },
        ])
        .select()
        .single();

      if (insertError) throw insertError;

      await fetchTransactions();

      return { data: data as Transaction, error: null };
    } catch (err: any) {
      console.error("Error adding transaction:", err);
      return { data: null, error: err.message };
    }
  };

  const deleteTransaction = async (transactionId: string) => {
    try {
      const { error: deleteError } = await supabase
        .from("transactions")
        .delete()
        .eq("id", transactionId);

      if (deleteError) throw deleteError;

      await fetchTransactions();

      return { error: null };
    } catch (err: any) {
      console.error("Error deleting transaction:", err);
      return { error: err.message };
    }
  };

  return {
    transactions,
    loading,
    error,
    refetch: fetchTransactions,
    addTransaction,
    deleteTransaction,
  };
}
