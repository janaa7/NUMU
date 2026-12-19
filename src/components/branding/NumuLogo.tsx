export function NumuLogo({ custom = false }: { custom?: boolean }) {
  return (
    <img
      src={
        custom
          ? '/branding/logo/numu-welcome.jpeg'
          : '/branding/logo/numu-logo-placeholder.svg'
      }
      className={
        custom ? 'size-14 rounded-md object-contain bg-white' : undefined
      }
      width="118"
      height="44"
      alt="NUMU"
    />
  )
}
