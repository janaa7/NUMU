import type { ReactNode } from 'react'
export function OnboardingLayout({
  header,
  children,
  footer,
}: {
  header?: ReactNode
  children: ReactNode
  footer?: ReactNode
}) {
  return (
    <main className="numu-container flex min-h-dvh flex-col gap-gutter-lg py-gutter-lg">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col gap-gutter-lg md:max-w-xl">
        {header}
        {children}
        {footer && <footer className="mt-auto">{footer}</footer>}
      </div>
    </main>
  )
}
