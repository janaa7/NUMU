import {
  useEffect,
  useId,
  useRef,
  type ComponentProps,
  type ReactNode,
} from 'react'
import { useTranslation } from 'react-i18next'

export function Icon({
  name,
  filled = false,
  mirror = false,
  size = '1.25rem',
}: {
  name: string
  filled?: boolean
  mirror?: boolean
  size?: string
}) {
  return (
    <span
      aria-hidden="true"
      dir="ltr"
      className={
        'material-symbols-outlined shrink-0 ' +
        (mirror ? 'rtl:-scale-x-100' : '')
      }
      style={{
        fontSize: size,
        fontVariationSettings: filled ? "'FILL' 1" : undefined,
      }}
    >
      {name}
    </span>
  )
}
type Action = ComponentProps<'button'>
export function Button({
  variant = 'primary',
  className = '',
  ...props
}: Action & { variant?: 'primary' | 'secondary' | 'text' }) {
  const colors = {
    primary:
      'bg-light-primary text-light-on-primary border-white/35 shadow-primary enabled:hover:bg-light-primary-container enabled:hover:text-light-surface-container-lowest',
    secondary: 'glass text-light-primary hover:bg-white/80',
    text: 'border-transparent text-light-primary hover:underline',
  }
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-gutter-sm rounded-lg border px-gutter-lg py-gutter-md font-label text-label-lg transition-colors duration-(--duration-state-change) ${colors[variant]} ${className}`}
      {...props}
    />
  )
}
export function IconButton({
  icon,
  label,
  mirror,
  plain = false,
  ...props
}: Omit<Action, 'children' | 'className'> & {
  icon: string
  label: string
  mirror?: boolean
  plain?: boolean
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className={
        'inline-grid size-11 shrink-0 place-items-center rounded-full ' +
        (plain ? '' : 'glass enabled:hover:bg-white/80')
      }
      {...props}
    >
      <Icon name={icon} mirror={mirror} />
    </button>
  )
}
export function Card({ children }: { children: ReactNode }) {
  return (
    <div className="min-w-0 rounded-xl border border-white/80 bg-white/65 p-gutter-md shadow-panel backdrop-blur-md">
      {children}
    </div>
  )
}
export function Badge({
  children,
  variant = 'warm',
}: {
  children: ReactNode
  variant?: 'warm' | 'sage'
}) {
  return (
    <span
      className={
        'inline-flex rounded-full px-gutter-md py-gutter-xs font-label text-label-sm ' +
        (variant === 'sage'
          ? 'bg-sage-soft text-light-primary'
          : 'bg-terracotta-soft text-light-secondary')
      }
    >
      {children}
    </span>
  )
}
export function Avatar({ name, src }: { name: string; src?: string }) {
  return src ? (
    <img className="size-14 rounded-full object-cover" src={src} alt={name} />
  ) : (
    <span
      role="img"
      aria-label={name}
      className="grid size-14 place-items-center rounded-full bg-sage-soft text-title-lg text-light-primary"
    >
      {Array.from(name.trim())[0]}
    </span>
  )
}
export function Toggle({
  checked,
  label,
  compact = false,
  onChange,
}: {
  checked: boolean
  label: string
  compact?: boolean
  onChange: (value: boolean) => void
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex min-h-11 items-center gap-3 text-label-lg"
    >
      <span className={compact ? 'sr-only' : undefined}>{label}</span>
      <span
        className={
          'flex w-12 shrink-0 rounded-full p-1 transition-colors duration-(--duration-state-change) ' +
          (checked ? 'bg-light-primary' : 'bg-light-outline') +
          (checked !== compact ? ' justify-end' : ' justify-start')
        }
      >
        <span className="size-5 rounded-full bg-white" />
      </span>
    </button>
  )
}
export function Tabs({
  options,
  value,
  onChange,
  label,
}: {
  options: string[]
  value: number
  onChange: (value: number) => void
  label: string
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex flex-wrap gap-gutter-xs rounded-lg border border-white/80 bg-white/45 p-gutter-xs backdrop-blur-md"
    >
      {options.map((option, index) => (
        <button
          key={index}
          type="button"
          aria-pressed={value === index}
          onClick={() => onChange(index)}
          className="min-h-11 flex-auto rounded-md px-gutter-sm sm:px-gutter-md py-gutter-sm text-label-lg text-light-on-surface-variant aria-pressed:bg-white/85 aria-pressed:text-light-primary aria-pressed:shadow-tab"
        >
          {option}
        </button>
      ))}
    </div>
  )
}
export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()
  const { t } = useTranslation()
  useEffect(() => {
    if (open) ref.current?.showModal()
    else ref.current?.close()
  }, [open])
  return (
    <dialog
      ref={ref}
      onCancel={onClose}
      aria-labelledby={id}
      className="m-auto w-md max-w-[90vw] rounded-xl bg-light-surface p-gutter-lg text-light-on-surface backdrop:bg-light-scrim/40"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 id={id} className="text-title-lg">
          {title}
        </h2>
        <IconButton icon="close" label={t('close')} onClick={onClose} />
      </div>
      {children}
    </dialog>
  )
}
