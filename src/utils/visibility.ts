import type { FieldConfig } from "@/types/form";

export const isFieldVisible = (
  field: FieldConfig,
  values: Record<string, unknown>
) => {
  if (field.visibleInPurposes) {
    const purposeValue = String(values.purpose ?? "").trim();
    if (!purposeValue || !field.visibleInPurposes.includes(purposeValue)) {
      return false;
    }
  }
  if (!field.visibleIf || field.visibleIf.length === 0) {
    return true;
  }
  return field.visibleIf.every((condition) => {
    const currentValue = values[condition.fieldId];
    if (typeof condition.equals === "boolean") {
      return Boolean(currentValue) === condition.equals;
    }
    if (typeof condition.equals === "string") {
      return String(currentValue ?? "").trim() === condition.equals;
    }
    console.log(currentValue, condition.equals);
    return currentValue === condition.equals;
  });
};
