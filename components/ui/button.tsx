import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import type { ComponentProps } from "react";
const variants = cva("btn", {
  variants: { variant: { default: "primary", outline: "" } },
  defaultVariants: { variant: "default" },
});
export function Button({
  className,
  variant,
  ...props
}: ComponentProps<"button"> & VariantProps<typeof variants>) {
  return (
    <button
      data-slot="button"
      className={cn(variants({ variant }), className)}
      {...props}
    />
  );
}
