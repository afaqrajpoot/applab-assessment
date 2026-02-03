import { useRef, type ChangeEvent } from "react";
import type { FieldConfig } from "@/types/form";
import { svgIcons } from "@/assets/icons/icons";
import { Button } from "@/components/ui/Button";

type SelectFieldProps = {
  field: FieldConfig;
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

export const SelectField = ({
  field,
  value,
  error,
  onChange,
}: SelectFieldProps) => {
  const selectRef = useRef<HTMLSelectElement | null>(null);

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onChange(event.target.value);
  };

  const handleIconClick = () => {
    if (!selectRef.current) {
      return;
    }
    selectRef.current.focus();
    const picker = selectRef.current as HTMLSelectElement & {
      showPicker?: () => void;
    };
    if (typeof picker.showPicker === "function") {
      picker.showPicker();
      return;
    }
    selectRef.current.click();
  };

  return (
    <div className={`${field.columnSpan === 2 ? "col-span-2" : ""} flex flex-col`}>
      <label className="mb-2 text-[16px] font-medium" htmlFor={field.id}>
        {field.label}
      </label>
      <div
        className={`flex h-11 items-center overflow-hidden rounded-[6px] border ${error ? "border-danger" : "border-border"
          }`}
      >
        <select
          id={field.id}
          ref={selectRef}
          className="h-full w-full cursor-pointer disabled:cursor-not-allowed appearance-none bg-transparent px-4 text-[16px] outline-none"
          value={value}
          onChange={handleChange}
        >
          <option value="">{field.placeholder ?? "Select"}</option>
          {field.options?.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <Button
          type="button"
          className="flex h-full w-[56px] cursor-pointer items-center justify-center border-l border-border text-primary-dark [&>svg]:h-8 [&>svg]:w-8"
          onMouseDown={(event) => event.preventDefault()}
          onClick={handleIconClick}
          size="none"
          variant="none"
        >
          {svgIcons.angleDown}
        </Button>
      </div>
      {error ? <div className="mt-2 text-[14px] text-danger">{error}</div> : null}
    </div>
  );
};
