import * as React from 'react'
import { cn } from '../../lib/utils'

export type SelectOption = {
  value: string
  label: string
}

export interface SelectProps extends React.HTMLAttributes<HTMLSelectElement> {
  options: SelectOption[]
  className?: string
  onValueChange?: (value: string) => void
  value?: string
  placeholder?: string
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ options, className, onValueChange, value, children, placeholder, ...props }, ref) => {
    return (
      <div className="relative">
        <select
          className={cn('flex h-10 w-full rounded-md border border-border bg-background px-3 pr-8 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50', className)}
          onChange={(e) => onValueChange?.(e.target.value)}
          value={value}
          ref={ref}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {children}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    )
  }
)
Select.displayName = 'Select'

export { Select }