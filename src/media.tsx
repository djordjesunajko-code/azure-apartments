import type { ImgHTMLAttributes } from 'react'

export const photoNames = ['balcony', 'exterior', 'studio', 'breakfast', 'apartment', 'beach', 'sunset'] as const
type PhotoName = (typeof photoNames)[number] | 'suite'

export function imageUrl(name: string, width: number) {
  return `${import.meta.env.BASE_URL}images/${name}-${width}.webp`
}

type PhotoProps = Pick<ImgHTMLAttributes<HTMLImageElement>, 'alt' | 'className' | 'loading'> & {
  name: PhotoName
  sizes: string
}

export function Photo({ name, sizes, loading = 'lazy', ...props }: PhotoProps) {
  return <img {...props} width={764} height={508} decoding="async" loading={loading}
    src={imageUrl(name, 764)} srcSet={`${imageUrl(name, 480)} 480w, ${imageUrl(name, 764)} 764w`} sizes={sizes} />
}

export function HeroPhoto({ alt }: { alt: string }) {
  return (
    <picture className="hero-photo">
      <source media="(max-width: 680px)" srcSet={`${imageUrl('hero-portrait', 480)} 480w, ${imageUrl('hero-portrait', 650)} 650w`} sizes="100vw" />
      <img src={imageUrl('hero', 1672)} srcSet={`${imageUrl('hero', 1200)} 1200w, ${imageUrl('hero', 1672)} 1672w`}
        sizes="100vw" width={1672} height={941} fetchPriority="high" alt={alt} />
    </picture>
  )
}
