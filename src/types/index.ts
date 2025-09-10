export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  source: string;
  score: number;
  status: "new" | "contacted" | "qualified" | "unqualified";
}

export interface Opportunity {
  id: string;
  name: string;
  stage: string;
  amount?: number;
  accountName: string;
}

export type SortField = "score" | "name" | "company";
export type SortOrder = "asc" | "desc";

export interface FilterState {
  search: string;
  status: string;
  sortField: SortField;
  sortOrder: SortOrder;
}
