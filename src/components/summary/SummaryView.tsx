import { formSchema } from "@/config/formSchema";
import { isFieldVisible } from "@/utils/visibility";

type SummaryViewProps = {
  values: Record<string, unknown>;
};

const formatValue = (value: unknown) => {
  if (Array.isArray(value)) {
    const names = value
      .map((file) => (file instanceof File ? file.name : String(file)))
      .filter(Boolean);
    return names.length ? names.join(", ") : "—";
  }
  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }
  if (value === null || value === undefined || String(value).trim() === "") {
    return "—";
  }
  return String(value);
};

export const SummaryView = ({ values }: SummaryViewProps) => {
  return (
    <div className="flex flex-col gap-8">
      {formSchema.tabs
        .filter((tab) => tab.id !== "summary")
        .map((tab) => (
          <div key={tab.id}>
            <div className="font-aktiv text-[18px] text-primary-dark mb-4">
              {tab.label}
            </div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-4 max-[768px]:grid-cols-1">
              {tab.fields
                .filter((field) => isFieldVisible(field, values))
                .map((field) => (
                  <div key={field.id}>
                    <div className="text-[14px] text-placeholder mb-1">
                      {field.label}
                    </div>
                    <div className="text-[16px] text-black">
                      {formatValue(values[field.id])}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
    </div>
  );
};
