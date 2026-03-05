/**
 * Form component for adding/editing expenses
 */

import React, { useState } from "react";
import { ExpenseFormData } from "../types";
import { EXPENSE_CATEGORIES } from "../constants/categories";
import { TextField, SelectBox, Button } from "../vibes";
import { useExpenseForm } from "../hooks/useExpenseForm";

interface ExpenseFormProps {
  initialData?: Partial<ExpenseFormData>;
  onSubmit: (data: ExpenseFormData) => Promise<void>;
  onCancel?: () => void;
  submitLabel?: string;
}

export function ExpenseForm({
  initialData,
  onSubmit,
  onCancel,
  submitLabel = "Add Expense",
}: ExpenseFormProps) {
  const [showCustomCategory, setShowCustomCategory] = useState(
    initialData?.category === "Other",
  );
  const [customCategory, setCustomCategory] = useState("");

  const { formData, errors, isSubmitting, handleChange, handleSubmit } =
    useExpenseForm({
      initialData,
      onSubmit: async (data) => {
        // Determine the final category value
        let finalCategory = data.category;

        // If "Other" is selected and there's a custom category, use that
        if (data.category === "Other" && customCategory.trim()) {
          finalCategory = customCategory.trim();
        }

        // Submit with the final category
        await onSubmit({
          ...data,
          category: finalCategory,
        });
      },
    });

  const today = new Date().toISOString().split("T")[0]; // Today's date in YYYY-MM-DD format

  const formStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  };

  const buttonGroupStyle: React.CSSProperties = {
    display: "flex",
    gap: "0.5rem",
    marginTop: "0.5rem",
  };

  const categoryOptions = EXPENSE_CATEGORIES.map((category) => ({
    value: category,
    label: category,
  }));

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    handleChange("category", value);

    // Show custom category input if "Other" is selected
    setShowCustomCategory(value === "Other");

    // If switching away from "Other", clear the custom category
    if (value !== "Other") {
      setCustomCategory("");
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate custom category if "Other" is selected
    if (showCustomCategory && !customCategory.trim()) {
      // You could add this to your errors state
      alert("Please enter a custom category name");
      return;
    }

    await handleSubmit(e);
  };

  return (
    <form onSubmit={handleFormSubmit} style={formStyle}>
      <TextField
        label="Amount"
        type="number"
        step="0.01"
        placeholder="0.00"
        value={formData.amount}
        onChange={(e) => handleChange("amount", e.target.value)}
        error={errors.amount}
        fullWidth
        required
      />

      <TextField
        label="Description"
        type="text"
        placeholder="Enter description"
        value={formData.description}
        onChange={(e) => handleChange("description", e.target.value)}
        error={errors.description}
        fullWidth
        required
      />

      <SelectBox
        label="Category"
        options={categoryOptions}
        value={formData.category}
        onChange={handleCategoryChange}
        error={errors.category}
        fullWidth
        required
      />

      {showCustomCategory && (
        <TextField
          label="Custom Category Name"
          type="text"
          placeholder="Enter custom category name"
          value={customCategory}
          onChange={(e) => setCustomCategory(e.target.value)}
          error={
            !customCategory.trim()
              ? "Custom category name is required"
              : undefined
          }
          fullWidth
          required
        />
      )}

      <TextField
        label="Date"
        type="date"
        value={formData.date}
        onChange={(e) => handleChange("date", e.target.value)}
        error={errors.date}
        fullWidth
        required
        max={today}
      />

      <div style={buttonGroupStyle}>
        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
          fullWidth
        >
          {isSubmitting ? "Submitting..." : submitLabel}
        </Button>
        {onCancel && (
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
