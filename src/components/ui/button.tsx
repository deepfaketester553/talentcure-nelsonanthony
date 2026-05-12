
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 transform active:scale-95",
  {
    variants: {
      variant: {
        default: "bg-healthcare-accent text-white shadow-lg hover:bg-healthcare-primary hover:shadow-xl hover:-translate-y-1 hover:scale-105",
        destructive:
          "bg-destructive text-destructive-foreground shadow-lg hover:bg-destructive/90 hover:shadow-xl hover:-translate-y-1",
        outline:
          "border-2 border-healthcare-accent text-healthcare-accent bg-transparent shadow-lg hover:bg-healthcare-accent hover:text-white hover:-translate-y-1",
        secondary:
          "bg-healthcare-secondary text-white shadow-lg hover:bg-healthcare-primary hover:shadow-xl hover:-translate-y-1 hover:scale-105",
        ghost: "text-healthcare-accent hover:bg-healthcare-accent/10 hover:text-healthcare-primary hover:-translate-y-0.5",
        link: "text-healthcare-accent underline-offset-4 hover:underline hover:text-healthcare-primary transform-none hover:translate-y-0",
        gradient: "bg-gradient-isometric text-white shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:scale-105",
        isometric: "bg-gradient-to-br from-healthcare-accent to-healthcare-support text-white shadow-xl hover:shadow-2xl hover:-translate-y-2 hover:rotate-1 transform-gpu"
      },
      size: {
        default: "h-12 px-6 py-3",
        sm: "h-9 rounded-lg px-3 text-xs",
        lg: "h-14 rounded-xl px-8 text-base font-bold",
        xl: "h-16 rounded-2xl px-10 text-lg font-bold",
        icon: "h-10 w-10",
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
