export type FieldType =
  | "text"
  | "textarea"
  | "select"
  | "file"
  | "checkbox";

export type VisibilityCondition = {
  fieldId: string;
  equals: string | boolean;
};

export type FieldConfig = {
  id: string;
  label: string;
  type: FieldType;
  required?: boolean;
  requiredWhenVisible?: boolean;
  placeholder?: string;
  options?: string[];
  multiple?: boolean;
  accept?: string;
  helperText?: string;
  validations?: {
    email?: boolean;
    numeric?: boolean;
  };
  visibleInPurposes?: string[];
  visibleIf?: VisibilityCondition[];
  columnSpan?: 1 | 2;
};

export type TabConfig = {
  id: "application" | "purpose" | "additional" | "summary";
  label: string;
  step: string;
  description: string;
  fields: FieldConfig[];
};

export type FormSchema = {
  tabs: TabConfig[];
};
