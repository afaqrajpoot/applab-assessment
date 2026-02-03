import type { FieldConfig } from "@/types/form";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearFieldError, setErrors, setValue } from "@/store/formSlice";
import { CheckboxField } from "@/components/form/fields/CheckboxField";
import { FileUploadField } from "@/components/form/fields/FileUploadField";
import { SelectField } from "@/components/form/fields/SelectField";
import { TextField } from "@/components/form/fields/TextField";
import { TextareaField } from "@/components/form/fields/TextareaField";
import { validateField } from "@/utils/validation";

type FieldRendererProps = {
  field: FieldConfig;
  error?: string;
};

export const FieldRenderer = ({ field, error }: FieldRendererProps) => {
  const dispatch = useAppDispatch();
  const value = useAppSelector((state) => state.form.values[field.id]);
  const errors = useAppSelector((state) => state.form.errors);
  const uploadLoading = useAppSelector(
    (state) => state.form.uploadLoading[field.id]
  );

  const onChange = (nextValue: string | boolean | File[]) => {
    dispatch(setValue({ fieldId: field.id, value: nextValue }));
    if (error) {
      dispatch(clearFieldError(field.id));
    }
  };

  const handleBlur = () => {
    if (!field.validations?.email) {
      return;
    }
    const message = validateField(field, value, true);
    if (message) {
      dispatch(setErrors({ ...errors, [field.id]: message }));
      return;
    }
    if (errors[field.id]) {
      dispatch(clearFieldError(field.id));
    }
  };

  switch (field.type) {
    case "text":
      return (
        <TextField
          field={field}
          value={String(value ?? "")}
          error={error}
          onChange={onChange}
          onBlur={handleBlur}
        />
      );
    case "textarea":
      return (
        <TextareaField
          field={field}
          value={String(value ?? "")}
          error={error}
          onChange={onChange}
        />
      );
    case "select":
      return (
        <SelectField
          field={field}
          value={String(value ?? "")}
          error={error}
          onChange={onChange}
        />
      );
    case "checkbox":
      return (
        <CheckboxField
          field={field}
          checked={Boolean(value)}
          error={error}
          onChange={onChange}
        />
      );
    case "file":
      return (
        <FileUploadField
          field={field}
          files={Array.isArray(value) ? value : []}
          error={error}
          loading={Boolean(uploadLoading)}
          onChange={onChange}
        />
      );

    default:
      return null;
  }
};
