import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-heading font-semibold transition-amti focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-success focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-dark rounded-[12px] shadow-amti hover:shadow-amti-lg",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-[12px]",
        outline:
          "border-2 border-primary text-primary bg-transparent hover:bg-primary hover:text-primary-foreground rounded-[12px]",
        secondary:
          "bg-white text-primary border-2 border-white hover:bg-white/90 rounded-[12px] shadow-amti",
        ghost: "hover:bg-primary/10 hover:text-primary rounded-[12px]",
        link: "text-primary underline-offset-4 hover:underline",
        hero: "bg-white text-primary hover:bg-white/90 font-heading font-bold shadow-amti-lg hover:shadow-xl rounded-[12px]",
        accent: "bg-accent text-accent-foreground hover:bg-accent/90 rounded-[12px] shadow-amti",
      },
      size: {
        default: "h-11 px-6 py-3 text-base min-h-[44px]",
        sm: "h-9 px-4 py-2 text-sm min-h-[36px]",
        lg: "h-14 px-8 py-4 text-lg min-h-[56px]",
        icon: "h-11 w-11 min-h-[44px] min-w-[44px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
