import { useState, useMemo } from "react";
import { Users, Target, AlertCircle } from "lucide-react";
import { useLeads } from "./hooks/useLeads";
import { useOpportunities } from "./hooks/useOpportunities";
import { usePersistedFilters } from "./hooks/usePersistedFilters";
import { useToast } from "./hooks/useToast";
import { LeadFilters } from "./components/leads/LeadFilters";
import { LeadTable } from "./components/leads/LeadTable";
import { LeadDetailPanel } from "./components/leads/LeadDetailPanel";
import { OpportunityTable } from "./components/opportunities/OpportunityTable";
import { LoadingSpinner } from "./components/ui/LoadingSpinner";
import { Button } from "./components/ui/Button";
import { ToastContainer } from "./components/ui/Toast";
import { filterAndSortLeads } from "./utils";
import type { Lead } from "./types";

function App() {
  const { leads, loading, error, updateLead, refetch } = useLeads();
  const { opportunities, createOpportunity } = useOpportunities();
  const [filters, setFilters] = usePersistedFilters();
  const toast = useToast();
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const filteredLeads = useMemo(
    () => filterAndSortLeads(leads, filters),
    [leads, filters]
  );

  const handleLeadClick = (lead: Lead) => {
    setSelectedLead(lead);
    setIsPanelOpen(true);
  };

  const handlePanelClose = () => {
    setIsPanelOpen(false);
    setSelectedLead(null);
  };

  const handleUpdateLead = async (
    leadId: string,
    updates: Partial<Lead>
  ): Promise<boolean> => {
    try {
      const success = await updateLead(leadId, updates);
      // Update selected lead if it's the one being edited
      if (selectedLead?.id === leadId) {
        setSelectedLead((prev) => (prev ? { ...prev, ...updates } : null));
      }
      toast.success("Lead updated successfully");
      return success;
    } catch {
      toast.error("Failed to update lead");
      throw new Error("Failed to update lead");
    }
  };

  const handleConvertToOpportunity = (lead: Lead, amount?: number) => {
    createOpportunity(lead, amount);
    toast.success(`Successfully converted ${lead.name} to opportunity`);
    // Remove lead from list after conversion
    // In a real app, you might update the lead status instead
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="lg" className="mx-auto mb-4" />
          <p className="text-gray-600">Loading leads...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Something went wrong
          </h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <Button onClick={refetch}>Try Again</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Leads Manager
          </h1>
          <p className="text-gray-600">
            Manage leads and convert them to opportunities
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <Users className="w-8 h-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Leads</p>
                <p className="text-2xl font-bold text-gray-900">
                  {leads.length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <Target className="w-8 h-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">
                  Qualified Leads
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {leads.filter((lead) => lead.status === "qualified").length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <Target className="w-8 h-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">
                  Opportunities
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {opportunities.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <LeadFilters filters={filters} onFiltersChange={setFilters} />

        {/* Main Content */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Opportunities - shows first on mobile */}
          <div className="xl:col-span-1 order-1 xl:order-2">
            <OpportunityTable opportunities={opportunities} />
          </div>

          {/* Leads Table - shows second on mobile */}
          <div className="xl:col-span-2 order-2 xl:order-1">
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-gray-900">
                Leads ({filteredLeads.length})
              </h2>
            </div>
            <LeadTable leads={filteredLeads} onLeadClick={handleLeadClick} />
          </div>
        </div>
      </div>

      {/* Lead Detail Panel */}
      <LeadDetailPanel
        lead={selectedLead}
        isOpen={isPanelOpen}
        onClose={handlePanelClose}
        onUpdateLead={handleUpdateLead}
        onConvertToOpportunity={handleConvertToOpportunity}
      />

      {/* Toast Notifications */}
      <ToastContainer toasts={toast.toasts} onRemove={toast.removeToast} />
    </div>
  );
}

export default App;
