import * as React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={
          "w-full h-8 rounded-md border border-input bg-background px-2 text-xs text-foreground shadow-none outline-none focus-visible:ring-1 focus-visible:ring-[hsl(var(--ring))] focus-visible:border-[hsl(var(--ring))] " +
          (className ?? "")
        }
        {...props}
      />
    );
  }
);

Input.displayName = "Input";
