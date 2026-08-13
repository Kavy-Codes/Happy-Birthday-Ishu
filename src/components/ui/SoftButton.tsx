import { forwardRef } from 'react'
import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface SoftButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'cream' | 'gold'
  size?: 'md' | 'lg'
}

const baseStyles =
  'soft-spring inline-flex items-center justify-center gap-2 rounded-full font-sans font-medium tracking-wide select-none disabled:opacity-50 disabled:pointer-events-none'

const variants: Record<NonNullable<SoftButtonProps['variant']>, string> = {
  primary:
    'bg-plum text-cream shadow-soft hover:bg-plum-soft active:bg-plum-deep',
  ghost:
    'bg-transparent text-bark border border-bark/20 hover:bg-bark/5',
  cream:
    'bg-cream text-bark shadow-paper hover:bg-cream-soft',
  gold:
    'bg-gold-soft text-plum-deep shadow-soft hover:bg-gold',
}

const sizes: Record<NonNullable<SoftButtonProps['size']>, string> = {
  md: 'min-h-[44px] px-6 py-3 text-[15px]',
  lg: 'min-h-[52px] px-8 py-4 text-base',
}

export const SoftButton = forwardRef<HTMLButtonElement, SoftButtonProps>(
  function SoftButton({ className, variant = 'primary', size = 'lg', ...props }, ref) {
    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      />
    )
  },
)
