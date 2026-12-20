import { forwardRef, type ButtonHTMLAttributes } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill text-sm font-medium transition-[color,background-color,border-color,box-shadow,filter,transform] duration-fast ease-expo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        /* 主按钮:填充金,文字用 primary-foreground(深色),对比度达标 */
        default:
          "bg-gold-fill text-primary-foreground shadow-glow hover:-translate-y-px hover:brightness-[1.03] hover:shadow-lift",
        outline:
          "border border-gold-ink/40 bg-transparent text-foreground hover:border-gold-ink hover:bg-primary/10",
        glass: "glass-chrome text-foreground shadow-soft hover:bg-card",
        /* 固定深色场景(Noir)专用 */
        noir: "noir-glass text-noir-text hover:bg-white/[0.14]",
        ghost: "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
      },
      size: {
        default: "h-11 px-7",
        sm: "h-9 px-4 text-xs",
        lg: "h-14 px-10 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
)
Button.displayName = "Button"

export { Button, buttonVariants }
