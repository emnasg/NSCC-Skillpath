import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../utils/cn.js";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-[8px] font-bold text-[16px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-[#004780] text-white hover:bg-[#023660] leading-[1.5]",
        secondary:
          "bg-[#b5e5fd] text-[#004780] hover:bg-[#79d1fd] leading-[1.5]",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-solid border-[#004780] bg-white text-[#004780] hover:bg-[#f0f4f8] leading-[1.5]",
        ghost:
          "hover:bg-accent text-gray-600 hover:text-gray-900 transition-colors",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "px-[12px] py-[8px]",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const Button = React.forwardRef(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
