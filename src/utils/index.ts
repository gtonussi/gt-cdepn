import type { Lead, FilterState } from "../types";

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const filterAndSortLeads = (
  leads: Lead[],
  filters: FilterState
): Lead[] => {
  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      !filters.search ||
      lead.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      lead.company.toLowerCase().includes(filters.search.toLowerCase());

    const matchesStatus = !filters.status || lead.status === filters.status;

    return matchesSearch && matchesStatus;
  });

  // Sort leads
  return filteredLeads.sort((a, b) => {
    const aValue = a[filters.sortField];
    const bValue = b[filters.sortField];

    if (typeof aValue === "number" && typeof bValue === "number") {
      return filters.sortOrder === "asc" ? aValue - bValue : bValue - aValue;
    }

    const aStr = String(aValue).toLowerCase();
    const bStr = String(bValue).toLowerCase();

    if (filters.sortOrder === "asc") {
      return aStr < bStr ? -1 : aStr > bStr ? 1 : 0;
    } else {
      return aStr > bStr ? -1 : aStr < bStr ? 1 : 0;
    }
  });
};

export const getStatusColor = (status: string): string => {
  switch (status) {
    case "new":
      return "bg-blue-100 text-blue-800";
    case "contacted":
      return "bg-yellow-100 text-yellow-800";
    case "qualified":
      return "bg-green-100 text-green-800";
    case "unqualified":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export const getScoreColor = (score: number): string => {
  if (score >= 90) return "text-green-600";
  if (score >= 75) return "text-yellow-600";
  return "text-red-600";
};
