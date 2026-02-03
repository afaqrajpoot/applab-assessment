import { formSchema } from "@/config/formSchema";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { resetForm, setErrors, setTabIndex } from "@/store/formSlice";
import { isFieldVisible } from "@/utils/visibility";
import { validateField } from "@/utils/validation";
import { FieldRenderer } from "@/components/form/FieldRenderer";
import { SummaryView } from "@/components/summary/SummaryView";
import { TabNav } from "@/components/layout/TabNav";
import { svgIcons } from "@/assets/icons";
import { Button } from "@/components/ui/Button";

export const FormWizard = () => {
  const dispatch = useAppDispatch();
  const { currentTabIndex, values, errors } = useAppSelector(
    (state) => state.form
  );

  const tabs = formSchema.tabs;
  const currentTab = tabs[currentTabIndex];

  const getVisibleFields = () =>
    currentTab.fields.filter((field) => isFieldVisible(field, values));

  const visibleFields = getVisibleFields();

  const validateTab = () => {
    const nextErrors: Record<string, string> = {};
    getVisibleFields().forEach((field) => {
      const message = validateField(field, values[field.id], true);
      if (message) {
        nextErrors[field.id] = message;
      }
    });
    return nextErrors;
  };

  const isTabComplete = () => {
    const nextErrors = validateTab();
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    const nextErrors = validateTab();
    dispatch(setErrors(nextErrors));
    if (Object.keys(nextErrors).length === 0) {
      dispatch(setTabIndex(currentTabIndex + 1));
    }
  };

  const handlePrevious = () => {
    dispatch(setTabIndex(Math.max(0, currentTabIndex - 1)));
  };

  const handleSubmit = () => {
    const nextErrors = validateTab();
    dispatch(setErrors(nextErrors));
    if (Object.keys(nextErrors).length === 0) {
      window.alert("Form submitted successfully.");
      dispatch(resetForm());
    }
  };

  const handleCancel = () => {
    dispatch(resetForm());
  };

  const canNavigateTo = (index: number) => {
    return index <= currentTabIndex;
  };

  const showSummary = currentTab.id === "summary";

  return (
    <div className="w-full max-w-[1440px] bg-card rounded-lg px-4 py-6 sm:px-8 sm:py-8 xl:px-10 xl:py-8 h-[calc(100vh-70px)] max-[768px]:h-[calc(100vh-40px)] flex flex-col">
      <div className="sticky top-0 bg-card z-20 pb-2">
        <TabNav
          tabs={tabs}
          currentIndex={currentTabIndex}
          onTabClick={(index) => canNavigateTo(index) && dispatch(setTabIndex(index))}
          canNavigateTo={canNavigateTo}
        />

        <div className="flex justify-between items-start mb-6 sm:mb-8">
          <div>
            <div className="font-aktiv text-[20px] font-medium text-primary-dark">
              {currentTab.label}
            </div>
            <div className="mt-2 text-[16px] leading-6 text-black/65">
              {currentTab.description}
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2">
        {showSummary ? (
          <>
            <SummaryView values={values} />
            <div className="mt-8">
              {visibleFields.map((field) => (
                <FieldRenderer key={field.id} field={field} error={errors[field.id]} />
              ))}
            </div>
          </>
        ) : (
          <div className="grid min-[1280px]:grid-cols-[370px_370px] grid-cols-2 gap-x-[39px] gap-y-6 max-[1024px]:grid-cols-2 max-[768px]:grid-cols-1">
            {visibleFields.map((field) => (
              <FieldRenderer key={field.id} field={field} error={errors[field.id]} />
            ))}
          </div>
        )}
      </div>

      <div className="sticky bottom-0  bg-card pt-4 z-20 flex items-center justify-between max-[768px]:flex-col max-[768px]:items-stretch max-[768px]:gap-4">
        <Button
          variant="secondary"
          size="md"
          onClick={handlePrevious}
          className="disabled:cursor-not-allowed"
          disabled={currentTabIndex === 0}
        >
          <span className="text-[12px] [&_svg]:h-6 [&_svg]:w-6 rotate-180 leading-none mr-[2px]" aria-hidden="true">
            {svgIcons.arrow}
          </span>
          Previous
        </Button>

        {showSummary ? (
          <div className="flex gap-4 max-[768px]:flex-col">
            <Button
              variant="tertiary"
              size="md"
              onClick={handleCancel}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={handleSubmit}
              disabled={!isTabComplete()}
            >
              Submit
              <span className="text-[18px] [&_svg]:h-6 [&_svg]:w-6 leading-none ml-[2px]" aria-hidden="true">
                {svgIcons.arrow}
              </span>
            </Button>
          </div>
        ) : (
          <Button
            variant="primary"
            size="md"
            onClick={handleNext}
            disabled={!isTabComplete()}
          >
            Next
            <span className="text-[12px] [&_svg]:h-6 [&_svg]:w-6  leading-none ml-[2px]" aria-hidden="true">
              {svgIcons.arrow}
            </span>
          </Button>
        )}
      </div>
    </div>
  );
};
