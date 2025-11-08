import { useState, useEffect } from "react";
import { generateHistoryData } from "@/data/dummy-data";
import type { HistoryResponse } from "@/types";

export const useHistoryData = (start: Date, end: Date) => {
  const [data, setData] = useState<HistoryResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    setLoading(true);
    const fetchData = () => {
      const historyData = generateHistoryData(start, end);
      setData(historyData);
      setLoading(false);
    };

    // Simulate fetching data
    const timeoutId = setTimeout(fetchData, 500); // Simulate network delay

    return () => clearTimeout(timeoutId);
  }, [start, end]);

  return { data, loading, error };
};
