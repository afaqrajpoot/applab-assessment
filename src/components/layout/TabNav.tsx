import { useEffect, useRef } from "react";
import { svgIcons } from "@/assets/icons";
import type { TabConfig } from "@/types/form";
import { Button } from "@/components/ui/Button";

type TabNavProps = {
        tabs: TabConfig[];
        currentIndex: number;
        onTabClick: (index: number) => void;
        canNavigateTo: (index: number) => boolean;
};

export const TabNav = ({
        tabs,
        currentIndex,
        onTabClick,
        canNavigateTo,
}: TabNavProps) => {
        const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

        useEffect(() => {
                const activeButton = buttonRefs.current[currentIndex];
                if (!activeButton) {
                        return;
                }
                activeButton.scrollIntoView({
                        behavior: "smooth",
                        block: "nearest",
                        inline: "center",
                });
        }, [currentIndex]);

        return (
                <div className="tab-nav-scroll flex gap-4 items-center mb-6 flex-nowrap pr-6 overflow-x-auto">
                        {tabs.map((tab, index) => {
                                const isActive = index === currentIndex;
                                const isCompleted = index < currentIndex;
                                const isProgressed = index <= currentIndex - 1;
                                const isDisabled = !canNavigateTo(index);

                                const stepContent = isCompleted ? (
                                        <span className="[&_svg]:h-4 [&_svg]:w-4 sm:[&_svg]:h-5 sm:[&_svg]:w-5 lg:[&_svg]:h-6 lg:[&_svg]:w-6">
                                                {svgIcons.check}
                                        </span>
                                ) : (
                                        tab.step
                                );
                                const pillBase =
                                        "relative h-[60px] w-[300px] shrink-0 rounded-full border-0 flex items-center justify-start gap-3 px-6 pl-[18px] text-[16px] font-medium text-[#013b82] bg-[#f2f2f5] after:content-[''] after:absolute after:-right-6 after:top-1/2 after:h-[2px] after:w-6 after:-translate-y-1/2 after:bg-[#d8d8d8] last:after:content-none max-[1024px]:w-[260px] max-[768px]:w-[220px]";
                                const pillState = isActive
                                        ? "bg-primary-dark text-white"
                                        : isCompleted
                                                ? "bg-primary text-white"
                                                : "";
                                const pillProgressed = isProgressed ? "after:bg-primary" : "";
                                const pillDisabled = isDisabled ? "opacity-70 cursor-not-allowed" : "";

                                const circleBase =
                                        "h-[32px] w-[32px] sm:h-[36px] sm:w-[36px] lg:h-[38px] lg:w-[38px] shrink-0 rounded-full bg-white flex items-center justify-center font-medium";
                                const circleState = isCompleted
                                        ? "text-green-500"
                                        : "text-primary-dark hover:text-primary-dark/80";
                                return (
                                        <Button
                                                key={tab.id}
                                                ref={(element: HTMLButtonElement | null) => {
                                                        buttonRefs.current[index] = element;
                                                }}
                                                className={`${pillBase} ${pillState} ${pillProgressed} ${pillDisabled}`}
                                                onClick={() => onTabClick(index)}
                                                disabled={isDisabled}
                                                size="none"
                                                variant="none"
                                        >
                                                <span className={`${circleBase} ${circleState}`}>
                                                        <span className="text-[16px] font-semibold">{stepContent}</span>
                                                </span>
                                                <span className="text-[16px] font-medium">{tab.label}</span>
                                        </Button>
                                );
                        })}
                </div>
        );
};
