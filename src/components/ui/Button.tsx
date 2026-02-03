import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ElementRef,
} from "react";

type ButtonVariant = "primary" | "secondary" | "tertiary" | "ghost" | "none";
type ButtonSize = "md" | "sm" | "none";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-primary text-white border-0",
  secondary: "bg-[#e1e1e1] text-primary-dark border-0",
  tertiary: "bg-white text-primary-dark border border-border",
  ghost: "bg-transparent",
  none: "",
};

const sizeClasses: Record<ButtonSize, string> = {
  md:
    "inline-flex items-center justify-center gap-2 h-10 rounded-[4px] px-6 text-[16px] font-medium cursor-pointer",
  sm:
    "inline-flex items-center justify-center gap-2 h-9 rounded-[4px] px-4 text-[14px] font-medium cursor-pointer",
  none: "",
};

export const Button = forwardRef<ElementRef<"button">, ButtonProps>(
  (
    {
      variant = "none",
      size = "none",
      className = "",
      type = "button",
      ...props
    },
    ref
  ) => {
    const classes = [
      sizeClasses[size],
      variantClasses[variant],
      "cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed",
      className,

    ]
      .filter(Boolean)
      .join(" ");

    return <button ref={ref} type={type} className={classes} {...props} />;
  }
);

Button.displayName = "Button";
