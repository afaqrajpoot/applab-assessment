import type { ChangeEvent } from "react";
import type { FieldConfig } from "@/types/form";

type TextFieldProps = {
  field: FieldConfig;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
};

export const TextField = ({
  field,
  value,
  error,
  onChange,
  onBlur,
}: TextFieldProps) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const rawValue = event.target.value;
    if (field.validations?.numeric) {
      onChange(rawValue.replace(/\D+/g, ""));
      return;
    }
    onChange(rawValue);
  };

  return (
    <div className={`${field.columnSpan === 2 ? "col-span-2" : ""} flex flex-col`}>
      <label className="mb-2 text-[16px] font-medium" htmlFor={field.id}>
        {field.label}
      </label>
      <input
        id={field.id}
        className={`h-11 rounded-[4px] border px-3 text-[16px] placeholder:text-placeholder focus:outline-none ${
          error
            ? "border-danger text-danger placeholder:text-danger/70 focus:ring-1 focus:ring-danger/40"
            : "border-border"
        }`}
        value={value}
        onChange={handleChange}
        onBlur={onBlur}
        placeholder={field.placeholder ?? ""}
        type={field.validations?.email ? "email" : "text"}
      />
      {field.helperText ? (
        <div className="mt-2 text-[15px] text-helper">{field.helperText}</div>
      ) : null}
      {error ? <div className="mt-2 text-[14px] text-danger">{error}</div> : null}
    </div>
  );
};
