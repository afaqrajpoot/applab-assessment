import type { FieldConfig } from "@/types/form";

type CheckboxFieldProps = {
  field: FieldConfig;
  checked: boolean;
  error?: string;
  onChange: (value: boolean) => void;
};

export const CheckboxField = ({
  field,
  checked,
  error,
  onChange,
}: CheckboxFieldProps) => {
  return (
    <div className={`${field.columnSpan === 2 ? "col-span-2" : ""} flex flex-col`}>
      <label className="flex items-center gap-3 text-[16px]">
        <input
          className="h-5 w-5 accent-primary"
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span className="text-[16px]">{field.label}</span>
      </label>
      {error ? <div className="mt-2 text-[14px] text-danger">{error}</div> : null}
    </div>
  );
};
