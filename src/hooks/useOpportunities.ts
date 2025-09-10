import { useState, useCallback } from "react";
import type { Opportunity, Lead } from "../types";

export const useOpportunities = () => {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);

  const createOpportunity = useCallback(
    (lead: Lead, amount?: number): Opportunity => {
      const opportunity: Opportunity = {
        id: `OPP${Date.now()}`,
        name: `${lead.company} - ${lead.name}`,
        stage: "prospecting",
        amount,
        accountName: lead.company,
      };

      setOpportunities((prev) => [...prev, opportunity]);
      return opportunity;
    },
    []
  );

  return {
    opportunities,
    createOpportunity,
  };
};
