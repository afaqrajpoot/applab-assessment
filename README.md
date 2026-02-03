# Vite + React Form Wizard

## Overview
This project is a multi-step form wizard built with React, Redux Toolkit, Tailwind CSS, and Vite. It includes tab navigation, validations, file uploads, and a summary step.

## Getting Started

### Prerequisites
- Node.js (LTS recommended)
- Yarn or npm

### Install dependencies
```bash
yarn
# or
npm install
```

### Run the app
```bash
yarn dev
# or
npm run dev
```

### Build for production
```bash
yarn build
# or
npm run build
```

### Preview production build
```bash
yarn preview
# or
npm run preview
```

## Project Structure
```
src/
  components/
    form/
      FieldRenderer.tsx
      FormWizard.tsx
      fields/
        CheckboxField.tsx
        FileUploadField.tsx
        SelectField.tsx
        TextareaField.tsx
        TextField.tsx
    layout/
      TabNav.tsx
    summary/
      SummaryView.tsx
    ui/
      Button.tsx
  config/
    formSchema.ts
  store/
    formSlice.ts
    hooks.ts
    store.ts
  styles/
    app.css
    icons/
      icons.tsx
      index.ts
  types/
    form.ts
  utils/
    countries.ts
    validation.ts
    visibility.ts
```

## Aliases
This project uses the `@` path alias for `src/`.

Example:
```ts
import { FormWizard } from "@/components/form/FormWizard";
```

Alias configuration:
- `tsconfig.json` (`paths`)
- `vite.config.ts` (`resolve.alias`)

## Notes
- File uploads are stored in Redux state; the serializable check is configured to ignore file values.
- Reusable buttons live in `src/components/ui/Button.tsx`.

