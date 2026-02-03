import type { FieldConfig } from "@/types/form";

const emailRegex =
  /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

export const validateField = (
  field: FieldConfig,
  value: unknown,
  isVisible: boolean
): string | null => {
  const stringValue = typeof value === "string" ? value.trim() : value;
  const isRequired = field.required && (isVisible || field.requiredWhenVisible);

  if (!isVisible && field.requiredWhenVisible) {
    return null;
  }

  if (isRequired) {
    if (field.type === "checkbox") {
      if (value !== true) {
        return "This field is required.";
      }
    } else if (field.type === "file") {
      const files = Array.isArray(value) ? value : [];
      if (files.length === 0) {
        return "This field is required.";
      }
    } else {
      if (!stringValue || String(stringValue).trim().length === 0) {
        return "This field is required.";
      }
    }
  }

  if (stringValue && field.validations?.email) {
    if (!emailRegex.test(String(stringValue))) {
      return "Enter a valid email address.";
    }
  }

  if (stringValue && field.validations?.numeric) {
    if (!/^\d+$/.test(String(stringValue))) {
      return "Numbers only.";
    }
  }

  return null;
};
