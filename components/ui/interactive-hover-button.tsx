import React from "react"
import { ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"

interface InteractiveHoverButtonProps {
  children: React.ReactNode
  className?: string
  href?: string
  target?: string
  rel?: string
  onClick?: React.MouseEventHandler<HTMLElement>
  type?: "button" | "submit" | "reset"
  "aria-label"?: string
}

export function InteractiveHoverButton({
  children,
  className,
  href,
  target,
  rel,
  onClick,
  type = "button",
  ...props
}: InteractiveHoverButtonProps) {
  const sharedClassName = cn(
    "group bg-background relative inline-flex w-auto cursor-pointer items-center justify-center overflow-hidden rounded-full border p-2 px-6 text-center font-semibold",
    className
  )

  const content = (
    <>
      <div className="flex items-center justify-center gap-2">
        <div className="bg-primary h-2 w-2 rounded-full transition-all duration-300 group-hover:scale-[100.8]" />
        <span className="inline-block transition-all duration-300 group-hover:translate-x-12 group-hover:opacity-0">
          {children}
        </span>
      </div>
      <div
        aria-hidden="true"
        className="text-primary-foreground absolute inset-0 z-10 flex translate-x-12 items-center justify-center gap-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
      >
        <span>{children}</span>
        <ArrowRight className="w-4 h-4" />
      </div>
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={sharedClassName}
        {...props}
      >
        {content}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={sharedClassName} {...props}>
      {content}
    </button>
  )
}
