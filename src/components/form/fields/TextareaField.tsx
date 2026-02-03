import type { ChangeEvent } from "react";
import type { FieldConfig } from "@/types/form";

type TextareaFieldProps = {
  field: FieldConfig;
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

export const TextareaField = ({
  field,
  value,
  error,
  onChange,
}: TextareaFieldProps) => {
  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    onChange(event.target.value);
  };

  return (
    <div className={`${field.columnSpan === 2 ? "col-span-2" : ""} flex flex-col`}>
      <label className="mb-2 text-[16px] font-medium" htmlFor={field.id}>
        {field.label}
      </label>
      <textarea
        id={field.id}
        className={`min-h-[120px] rounded-[4px] border px-3 py-3 text-[16px] placeholder:text-placeholder ${
          error ? "border-danger" : "border-border"
        }`}
        value={value}
        onChange={handleChange}
        placeholder={field.placeholder ?? ""}
        rows={5}
      />
      {error ? <div className="mt-2 text-[14px] text-danger">{error}</div> : null}
    </div>
  );
};
