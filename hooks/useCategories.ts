import { supabase } from "@/lib/supabase";
import { Category } from "@/types/type";
import { useEffect, useState } from "react";

export function useCategories(type?: "income" | "expense") {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type]);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      let query = supabase.from("categories").select("*").order("name");

      if (type) {
        query = query.eq("type", type);
      }

      const { data, error: fetchError } = await query;

      if (fetchError) throw fetchError;

      setCategories((data as Category[]) || []);
      setError(null);
    } catch (err: any) {
      setError(err.message);
      console.error("Error fetching categories:", err);
    } finally {
      setLoading(false);
    }
  };

  return { categories, loading, error, refetch: fetchCategories };
}
