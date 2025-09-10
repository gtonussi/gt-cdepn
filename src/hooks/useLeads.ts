import { useEffect, useState, useCallback } from "react";
import type { Lead } from "../types";
import leadsData from "../data/leads.json";

export const useLeads = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadLeads = useCallback(async () => {
    try {
      setLoading(true);
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));
      setLeads(leadsData as Lead[]);
      setError(null);
    } catch {
      setError("Failed to load leads");
    } finally {
      setLoading(false);
    }
  }, []);

  const updateLead = useCallback(
    async (leadId: string, updates: Partial<Lead>): Promise<boolean> => {
      const originalLeads = [...leads];

      // Optimistic update
      setLeads((prev) =>
        prev.map((lead) =>
          lead.id === leadId ? { ...lead, ...updates } : lead
        )
      );

      try {
        // Simulate API call with potential failure
        await new Promise((resolve, reject) => {
          setTimeout(() => {
            // Simulate 20% failure rate
            if (Math.random() < 0.2) {
              reject(new Error("Update failed"));
            } else {
              resolve(true);
            }
          }, 300);
        });

        return true;
      } catch {
        // Rollback on failure
        setLeads(originalLeads);
        throw new Error("Failed to update lead");
      }
    },
    [leads]
  );

  const deleteLead = useCallback((leadId: string) => {
    setLeads((prev) => prev.filter((lead) => lead.id !== leadId));
  }, []);

  useEffect(() => {
    loadLeads();
  }, [loadLeads]);

  return {
    leads,
    loading,
    error,
    updateLead,
    deleteLead,
    refetch: loadLeads,
  };
};
