import React from "react";
import { Search, Filter, ArrowUpDown } from "lucide-react";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Button } from "../ui/Button";
import type { FilterState, SortField, SortOrder } from "../../types";

interface LeadFiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

const statusOptions = [
  { value: "", label: "All Statuses" },
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "qualified", label: "Qualified" },
  { value: "unqualified", label: "Unqualified" },
];

const sortOptions = [
  { value: "score", label: "Score" },
  { value: "name", label: "Name" },
  { value: "company", label: "Company" },
];

export const LeadFilters: React.FC<LeadFiltersProps> = ({
  filters,
  onFiltersChange,
}) => {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFiltersChange({ ...filters, search: e.target.value });
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFiltersChange({ ...filters, status: e.target.value });
  };

  const handleSortFieldChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFiltersChange({ ...filters, sortField: e.target.value as SortField });
  };

  const toggleSortOrder = () => {
    const newOrder: SortOrder = filters.sortOrder === "asc" ? "desc" : "asc";
    onFiltersChange({ ...filters, sortOrder: newOrder });
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search by name or company..."
              value={filters.search}
              onChange={handleSearchChange}
              className="pl-10"
            />
          </div>
        </div>

        <div className="flex gap-2">
          <div className="flex-1">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Select
                options={statusOptions}
                value={filters.status}
                onChange={handleStatusChange}
                className="pl-10"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <div className="flex-1">
            <Select
              options={sortOptions}
              value={filters.sortField}
              onChange={handleSortFieldChange}
            />
          </div>
          <Button
            variant="secondary"
            onClick={toggleSortOrder}
            className="px-3"
            title={`Sort ${
              filters.sortOrder === "asc" ? "ascending" : "descending"
            }`}
          >
            <ArrowUpDown className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};
