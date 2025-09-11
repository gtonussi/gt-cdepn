import React, { useState, useEffect } from "react";
import { X, Save, AlertTriangle } from "lucide-react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import type { Lead } from "../../types";
import { validateEmail, getScoreColor } from "../../utils";

interface LeadDetailPanelProps {
  lead: Lead | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateLead: (leadId: string, updates: Partial<Lead>) => Promise<boolean>;
  onConvertToOpportunity: (lead: Lead, amount?: number) => void;
}

const statusOptions = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "qualified", label: "Qualified" },
  { value: "unqualified", label: "Unqualified" },
];

export const LeadDetailPanel: React.FC<LeadDetailPanelProps> = ({
  lead,
  isOpen,
  onClose,
  onUpdateLead,
  onConvertToOpportunity,
}) => {
  const [editedLead, setEditedLead] = useState<Partial<Lead>>({});
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [opportunityAmount, setOpportunityAmount] = useState("");
  const [showConvertForm, setShowConvertForm] = useState(false);

  useEffect(() => {
    if (lead) {
      setEditedLead({});
      setIsEditing(false);
      setError(null);
      setShowConvertForm(false);
    }
  }, [lead]);

  if (!isOpen || !lead) return null;

  const handleInputChange = (field: keyof Lead, value: string) => {
    let processedValue: string | number = value;

    // Convert score to number
    if (field === "score") {
      const numValue = parseInt(value, 10);
      processedValue = isNaN(numValue)
        ? 0
        : Math.min(Math.max(numValue, 0), 100);
    }

    setEditedLead((prev) => ({ ...prev, [field]: processedValue }));
    setError(null);
  };

  const handleSave = async () => {
    if (!lead) return;

    // Validate required fields
    const currentName = editedLead.name ?? lead.name;
    const currentCompany = editedLead.company ?? lead.company;
    const currentEmail = editedLead.email ?? lead.email;
    const currentScore = editedLead.score ?? lead.score;

    if (!currentName.trim()) {
      setError("Lead name is required");
      return;
    }

    if (!currentCompany.trim()) {
      setError("Company name is required");
      return;
    }

    if (!validateEmail(currentEmail)) {
      setError("Please enter a valid email address");
      return;
    }

    if (currentScore < 0 || currentScore > 100) {
      setError("Score must be between 0 and 100");
      return;
    }

    setIsSaving(true);
    setError(null);

    try {
      await onUpdateLead(lead.id, editedLead);
      setIsEditing(false);
      setEditedLead({});
    } catch {
      setError("Failed to update lead. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setEditedLead({});
    setIsEditing(false);
    setError(null);
  };

  const handleConvert = () => {
    if (!lead) return;

    const amount = opportunityAmount
      ? parseFloat(opportunityAmount)
      : undefined;
    onConvertToOpportunity(lead, amount);
    setShowConvertForm(false);
    setOpportunityAmount("");
    onClose();
  };

  const currentStatus = editedLead.status ?? lead.status;
  const currentEmail = editedLead.email ?? lead.email;

  return (
    <div className="fixed inset-0 overflow-hidden z-50">
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
          onClick={onClose}
        />

        <section className="absolute inset-y-0 right-0 pl-10 max-w-full flex">
          <div className="w-screen max-w-md">
            <div className="h-full flex flex-col bg-white shadow-xl">
              {/* Header */}
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-medium text-gray-900">
                    Lead Details
                  </h2>
                  <button
                    onClick={onClose}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto">
                <div className="px-6 py-4 space-y-6">
                  {/* Basic Info */}
                  <div className="space-y-4">
                    {isEditing ? (
                      <div className="space-y-4">
                        <Input
                          label="Lead Name"
                          value={editedLead.name ?? lead.name}
                          onChange={(e) =>
                            handleInputChange("name", e.target.value)
                          }
                          placeholder="Enter lead name..."
                        />
                        <Input
                          label="Company"
                          value={editedLead.company ?? lead.company}
                          onChange={(e) =>
                            handleInputChange("company", e.target.value)
                          }
                          placeholder="Enter company name..."
                        />
                        <p className="text-xs text-gray-500">ID: {lead.id}</p>
                      </div>
                    ) : (
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">
                          {editedLead.name ?? lead.name}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {editedLead.company ?? lead.company}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          ID: {lead.id}
                        </p>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                      {isEditing ? (
                        <>
                          <Select
                            label="Source"
                            options={[
                              { value: "Website", label: "Website" },
                              { value: "Referral", label: "Referral" },
                              { value: "LinkedIn", label: "LinkedIn" },
                              { value: "Cold Call", label: "Cold Call" },
                              { value: "Trade Show", label: "Trade Show" },
                            ]}
                            value={editedLead.source ?? lead.source}
                            onChange={(e) =>
                              handleInputChange("source", e.target.value)
                            }
                          />
                          <Input
                            label="Score (0-100)"
                            type="number"
                            min="0"
                            max="100"
                            value={(editedLead.score ?? lead.score).toString()}
                            onChange={(e) =>
                              handleInputChange("score", e.target.value)
                            }
                            placeholder="0-100"
                          />
                        </>
                      ) : (
                        <>
                          <div>
                            <span className="text-sm font-medium text-gray-700">
                              Source:
                            </span>
                            <p className="text-sm text-gray-900">
                              {editedLead.source ?? lead.source}
                            </p>
                          </div>
                          <div>
                            <span className="text-sm font-medium text-gray-700">
                              Score:
                            </span>
                            <p
                              className={`text-sm font-medium ${getScoreColor(
                                editedLead.score ?? lead.score
                              )}`}
                            >
                              {editedLead.score ?? lead.score}
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Editable Fields */}
                  <div className="border-t border-gray-200 pt-6">
                    <h4 className="text-sm font-medium text-gray-900 mb-4">
                      Contact Information
                    </h4>

                    <div className="space-y-4">
                      <Input
                        label="Email"
                        type="email"
                        value={currentEmail}
                        onChange={(e) =>
                          handleInputChange("email", e.target.value)
                        }
                        disabled={!isEditing}
                        error={error && editedLead.email ? error : undefined}
                      />

                      <Select
                        label="Status"
                        options={statusOptions}
                        value={currentStatus}
                        onChange={(e) =>
                          handleInputChange("status", e.target.value)
                        }
                        disabled={!isEditing}
                      />
                    </div>
                  </div>

                  {/* Convert to Opportunity */}
                  {!showConvertForm &&
                    (lead.status === "qualified" || lead.status === "new") && (
                      <div className="border-t border-gray-200 pt-6">
                        <Button
                          onClick={() => setShowConvertForm(true)}
                          className="w-full"
                        >
                          Convert to Opportunity
                        </Button>
                      </div>
                    )}

                  {showConvertForm && (
                    <div className="border-t border-gray-200 pt-6">
                      <h4 className="text-sm font-medium text-gray-900 mb-4">
                        Convert to Opportunity
                      </h4>
                      <div className="space-y-4">
                        <Input
                          label="Estimated Amount (optional)"
                          type="number"
                          placeholder="Enter amount..."
                          value={opportunityAmount}
                          onChange={(e) => setOpportunityAmount(e.target.value)}
                        />
                        <div className="flex space-x-3">
                          <Button onClick={handleConvert} className="flex-1">
                            Create Opportunity
                          </Button>
                          <Button
                            variant="secondary"
                            onClick={() => setShowConvertForm(false)}
                            className="flex-1"
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {error && (
                    <div className="border-t border-gray-200 pt-6">
                      <div className="flex items-center space-x-2 text-red-600">
                        <AlertTriangle className="w-4 h-4" />
                        <span className="text-sm">{error}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                <div className="flex space-x-3">
                  {isEditing ? (
                    <>
                      <Button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="flex-1"
                      >
                        <Save className="w-4 h-4 mr-2" />
                        {isSaving ? "Saving..." : "Save"}
                      </Button>
                      <Button
                        variant="secondary"
                        onClick={handleCancel}
                        disabled={isSaving}
                        className="flex-1"
                      >
                        Cancel
                      </Button>
                    </>
                  ) : (
                    <Button
                      onClick={() => setIsEditing(true)}
                      variant="secondary"
                      className="w-full"
                    >
                      Edit Lead
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
