import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { formSchema } from "@/config/formSchema";
import type { FieldConfig } from "@/types/form";

type FieldValue = string | boolean | File[] | null;

type FormState = {
  currentTabIndex: number;
  values: Record<string, FieldValue>;
  errors: Record<string, string>;
  uploadLoading: Record<string, boolean>;
};

const getDefaultValue = (field: FieldConfig): FieldValue => {
  switch (field.type) {
    case "checkbox":
      return false;
    case "file":
      return [];
    default:
      return "";
  }
};

const buildInitialValues = () => {
  const values: Record<string, FieldValue> = {};
  formSchema.tabs.forEach((tab) => {
    tab.fields.forEach((field) => {
      values[field.id] = getDefaultValue(field);
    });
  });
  return values;
};

const initialState: FormState = {
  currentTabIndex: 0,
  values: buildInitialValues(),
  errors: {},
  uploadLoading: {},
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    setValue: (
      state,
      action: PayloadAction<{ fieldId: string; value: FieldValue }>
    ) => {
      state.values[action.payload.fieldId] = action.payload.value;
    },
    setErrors: (state, action: PayloadAction<Record<string, string>>) => {
      state.errors = action.payload;
    },
    clearFieldError: (state, action: PayloadAction<string>) => {
      if (state.errors[action.payload]) {
        delete state.errors[action.payload];
      }
    },
    setTabIndex: (state, action: PayloadAction<number>) => {
      state.currentTabIndex = action.payload;
    },
    setUploadLoading: (
      state,
      action: PayloadAction<{ fieldId: string; isLoading: boolean }>
    ) => {
      state.uploadLoading[action.payload.fieldId] =
        action.payload.isLoading;
    },
    resetForm: (state) => {
      state.currentTabIndex = 0;
      state.values = buildInitialValues();
      state.errors = {};
      state.uploadLoading = {};
    },
  },
});

export const {
  setValue,
  setErrors,
  clearFieldError,
  setTabIndex,
  setUploadLoading,
  resetForm,
} = formSlice.actions;

export const formReducer = formSlice.reducer;
