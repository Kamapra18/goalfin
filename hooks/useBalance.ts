import { supabase } from "@/lib/supabase";
import { BalanceSummary } from "@/types/type";
import { useEffect, useState } from "react";

export function useBalance(userId: string) {
  const [balance, setBalance] = useState<BalanceSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (userId) {
      fetchBalance();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const fetchBalance = async () => {
    try {
      setLoading(true);

      const { data, error: fetchError } = await supabase
        .from("user_balance_summary")
        .select("*")
        .eq("user_id", userId)
        .single();

      if (fetchError) {
        // If no data yet, return zeros
        if (fetchError.code === "PGRST116") {
          setBalance({
            user_id: userId,
            total_income: 0,
            total_expense: 0,
            balance: 0,
          });
          setError(null);
          setLoading(false);
          return;
        }
        throw fetchError;
      }

      setBalance(data as BalanceSummary);
      setError(null);
    } catch (err: any) {
      setError(err.message);
      console.error("Error fetching balance:", err);
    } finally {
      setLoading(false);
    }
  };

  return { balance, loading, error, refetch: fetchBalance };
}
