import { supabase } from "@/lib/supabase";
import { Goal, GoalFormData, GoalUpdateData } from "@/types/type";
import { useEffect, useState } from "react";

interface UseGoalsOptions {
  userId: string;
  includeCompleted?: boolean;
  enabled?: boolean;
}

export function useGoals(options: UseGoalsOptions) {
  const { userId, includeCompleted = true } = options;
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (userId) {
      fetchGoals();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, includeCompleted]);

  const fetchGoals = async () => {
    try {
      setLoading(true);

      let query = supabase
        .from("goals")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (!includeCompleted) {
        query = query.eq("is_completed", false);
      }

      const { data, error: fetchError } = await query;

      if (fetchError) throw fetchError;

      setGoals((data as Goal[]) || []);
      setError(null);
    } catch (err: any) {
      setError(err.message);
      console.error("Error fetching goals:", err);
    } finally {
      setLoading(false);
    }
  };

  const addGoal = async (goalData: GoalFormData) => {
    try {
      const { data, error: insertError } = await supabase
        .from("goals")
        .insert([
          {
            name: goalData.name,
            target_amount: goalData.target_amount,
            user_id: userId,
          },
        ])
        .select()
        .single();

      if (insertError) throw insertError;

      await fetchGoals();

      return { data: data as Goal, error: null };
    } catch (err: any) {
      console.error("Error adding goal:", err);
      return { data: null, error: err.message };
    }
  };

  const updateGoal = async (goalId: string, updates: GoalUpdateData) => {
    try {
      const { data, error: updateError } = await supabase
        .from("goals")
        .update(updates)
        .eq("id", goalId)
        .select()
        .single();

      if (updateError) throw updateError;

      await fetchGoals();

      return { data: data as Goal, error: null };
    } catch (err: any) {
      console.error("Error updating goal:", err);
      return { data: null, error: err.message };
    }
  };

  const deleteGoal = async (goalId: string) => {
    try {
      const { error: deleteError } = await supabase
        .from("goals")
        .delete()
        .eq("id", goalId);

      if (deleteError) throw deleteError;

      await fetchGoals();

      return { error: null };
    } catch (err: any) {
      console.error("Error deleting goal:", err);
      return { error: err.message };
    }
  };

  return {
    goals,
    loading,
    error,
    refetch: fetchGoals,
    addGoal,
    updateGoal,
    deleteGoal,
  };
}
