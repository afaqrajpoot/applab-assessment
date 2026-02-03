import { useRef, type ChangeEvent } from "react";
import type { FieldConfig } from "@/types/form";
import { useAppDispatch } from "@/store/hooks";
import { setUploadLoading } from "@/store/formSlice";
import { Button } from "@/components/ui/Button";
import { svgIcons } from "@/assets/icons/icons";

type FileUploadFieldProps = {
  field: FieldConfig;
  files: File[];
  loading: boolean;
  error?: string;
  onChange: (files: File[]) => void;
};

export const FileUploadField = ({
  field,
  files,
  loading,
  error,
  onChange,
}: FileUploadFieldProps) => {
  const dispatch = useAppDispatch();
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files ?? []);
    dispatch(setUploadLoading({ fieldId: field.id, isLoading: true }));
    window.setTimeout(() => {
      dispatch(setUploadLoading({ fieldId: field.id, isLoading: false }));
    }, 700);
    const merged = field.multiple
      ? [...files, ...selectedFiles]
      : selectedFiles.slice(0, 1);
    onChange(merged);
    event.target.value = "";
  };

  const fileLabel = files.length ? files[0]?.name ?? "Choose file" : "Choose file";

  const handleRemove = (index: number) => {
    const nextFiles = files.filter((_, idx) => idx !== index);
    onChange(nextFiles);
    if (!field.multiple && inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handlePickerOpen = () => {
    if (loading) {
      return;
    }
    inputRef.current?.click();
  };

  return (
    <div className={`${field.columnSpan === 2 ? "col-span-2" : ""} flex flex-col`}>
      <label className="mb-2 text-[16px] font-medium" htmlFor={field.id}>
        {field.label}
      </label>
      <div
        className={`flex items-center overflow-hidden rounded-[4px] border h-11 cursor-pointer ${error ? "border-danger" : "border-border"
          }`}
        onClick={handlePickerOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            handlePickerOpen();
          }
        }}
      >
        <div className="flex-1 px-3 text-[16px] text-placeholder truncate flex items-center gap-2">
          <span className="truncate">{fileLabel}</span>
          {!field.multiple && files.length > 0 ? (
            <Button
              type="button"
              className="text-danger cursor-pointer text-[18px] leading-none"
              onClick={(event) => {
                event.stopPropagation();
                handleRemove(0);
              }}
              aria-label={`Remove ${files[0]?.name ?? "file"}`}
              size="none"
              variant="none"
            >
              {svgIcons.cross}
            </Button>
          ) : null}
        </div>
        <label
          className="bg-primary text-white text-[14px] px-[18px] h-full flex items-center cursor-pointer"
          onClick={(event) => event.stopPropagation()}
        >
          {loading ? "Uploading..." : "Upload"}
          <input
            id={field.id}
            type="file"
            className="hidden"
            onChange={handleChange}
            multiple={field.multiple}
            accept={field.accept}
            ref={inputRef}
          />
        </label>
      </div>
      {field.multiple && files.length > 0 ? (
        <div className="flex items-center flex-wrap gap-3 mt-3">
          {files.map((file, index) => (
            <div
              key={`${file.name}-${index}`}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-[#f7f7f7] text-[14px] text-[#4a4a4a]"
            >
              <span className="max-w-[200px] truncate">{file.name}</span>
              <Button
                type="button"
                className="text-danger cursor-pointer text-[18px] leading-none"
                onClick={() => handleRemove(index)}
                aria-label={`Remove ${file.name}`}
                size="none"
                variant="none"
              >
                {svgIcons.cross}
              </Button>
            </div>
          ))}
          <label className="w-[38px] h-[38px] rounded-full bg-primary text-white flex items-center justify-center text-[22px] font-semibold cursor-pointer">
            {svgIcons.plus}
            <input
              type="file"
              className="hidden"
              onChange={handleChange}
              multiple={field.multiple}
              accept={field.accept}
            />
          </label>
        </div>
      ) : null}
      {field.helperText ? (
        <div className="mt-2 text-[15px] text-helper">{field.helperText}</div>
      ) : null}
      {error ? <div className="mt-2 text-[14px] text-danger">{error}</div> : null}
    </div>
  );
};
