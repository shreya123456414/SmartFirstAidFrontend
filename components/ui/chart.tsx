"use client"

import * as React from "react"
import * as RechartsPrimitive from "recharts"

import { cn } from "@/lib/utils"

export type ChartConfig = {
  [key: string]: {
    label?: React.ReactNode
    color?: string
  }
}

export interface ChartContainerProps
  extends React.HTMLAttributes<HTMLDivElement> {
  config: ChartConfig
}

export function ChartContainer({
  config,
  className,
  children,
  ...props
}: ChartContainerProps) {
  return (
    <div
      className={cn("flex aspect-video justify-center text-xs", className)}
      {...props}
    >
      <RechartsPrimitive.ResponsiveContainer>
        {children}
      </RechartsPrimitive.ResponsiveContainer>
    </div>
  )
}

export function ChartTooltipContent({
  active,
  payload,
  label,
  className,
}: any) {
  if (!active || !payload || !payload.length) {
    return null
  }

  return (
    <div
      className={cn(
        "rounded-lg border bg-background p-2 shadow-sm",
        className
      )}
    >
      {label && (
        <div className="mb-1 text-muted-foreground text-xs">
          {label}
        </div>
      )}
      <div className="grid gap-1">
        {payload.map((item: any, index: number) => (
          <div key={index} className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">
              {item.name}
            </span>
            <span className="font-medium text-foreground">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export const ChartTooltip = RechartsPrimitive.Tooltip
export const ChartLegend = RechartsPrimitive.Legend