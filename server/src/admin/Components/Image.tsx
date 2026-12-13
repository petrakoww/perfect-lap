import React from 'react'

const ImageComponent = ({
  record,
  property,
  where
}: {
  record: any
  property: any
  where: 'list' | 'show'
}) => {
  const image = record?.params?.[property.path]

  const src = image ? `/public/cars/${image}` : '/public/assets/logo.png'

  return (
    <img
      src={src}
      alt="Car"
      style={{
        width: where === 'list' ? 120 : 400,
        height: where === 'list' ? 80 : 320,
        objectFit: 'contain',
        borderRadius: 6
      }}
    />
  )
}

export default ImageComponent
