import type { ReactNode } from 'react'
export function WelcomeLayout({
  children,
  header,
  illustration,
  footer,
}: {
  children: ReactNode
  header?: ReactNode
  illustration?: ReactNode
  footer?: ReactNode
}) {
  if (footer)
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-between px-page-margin py-gutter-xl lg:grid lg:max-w-5xl lg:grid-cols-2 lg:grid-rows-[auto_1fr_1fr] lg:gap-x-section lg:items-center">
        {header}
        <div className="my-auto flex flex-col items-center gap-gutter-lg py-gutter-lg lg:contents">
          <div className="w-64 max-w-full aspect-square overflow-hidden rounded-xl bg-white/65 backdrop-blur-md border border-white/80 p-gutter-sm shadow-panel lg:col-start-1 lg:row-start-2 lg:row-span-2 lg:w-full lg:justify-self-center">
            {illustration}
          </div>
          {children}
        </div>
        <footer className="flex flex-col gap-gutter-md pb-gutter-sm lg:col-start-2 lg:self-start">
          {footer}
        </footer>
      </main>
    )
  return (
    <main className="numu-container flex min-h-dvh flex-col gap-gutter-lg py-gutter-md">
      {header}
      <div
        className={
          'grid flex-1 items-center justify-items-center gap-gutter-lg ' +
          (illustration ? 'lg:grid-cols-2' : '')
        }
      >
        {illustration}
        <div className="grid w-full max-w-md min-w-0 gap-gutter-md">
          {children}
        </div>
      </div>
    </main>
  )
}
