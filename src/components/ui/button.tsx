import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] text-sm font-semibold ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "holo-button text-primary-foreground",
        destructive: "border border-destructive/40 bg-destructive/15 text-destructive hover:bg-destructive/25 shadow-[0_0_18px_hsl(var(--destructive)/0.18)]",
        outline: "border border-border bg-card/60 text-foreground backdrop-blur-md shadow-[inset_0_1px_0_hsl(var(--foreground)/0.06)] hover:border-primary/60 hover:bg-primary/10",
        secondary: "border border-border/60 bg-secondary/70 text-secondary-foreground backdrop-blur-md hover:bg-secondary",
        browser: "border border-[hsl(var(--founder))] bg-[hsl(var(--founder))] text-[hsl(var(--founder-foreground))] shadow-[0_4px_20px_hsl(var(--founder)/0.35)] hover:bg-[hsl(var(--founder)/0.85)] focus-visible:ring-[hsl(var(--founder))]",
        ghost: "text-foreground hover:bg-primary/10 hover:text-primary",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-[9px] px-3",
        lg: "h-11 rounded-[12px] px-8",
        icon: "h-10 w-10 rounded-[10px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
