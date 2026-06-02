import { useState } from 'react'

interface Props {
  src?: string
  alt: string
  category: string
}

export function TemplateThumb({ src, alt, category }: Props) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div className="template-card-thumb template-card-placeholder" aria-hidden="true">
        {category}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className="template-card-thumb"
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}
