import { useState, useEffect } from 'react';

export default function OptimizedImage({ 
  src, 
  alt, 
  width = 500, 
  height = 500,
  ...props 
}) {
  const [imageSrc, setImageSrc] = useState(null);

  useEffect(() => {
    // Check if WebP is supported
    const img = new Image();
    img.onload = img.onerror = () => {
      const isWebP = img.height === 0;
      if (src) {
        if (isWebP && src.includes('unsplash')) {
          // Convert to WebP for Unsplash
          setImageSrc(`${src}&fm=webp&q=75`);
        } else if (src.includes('unsplash')) {
          setImageSrc(`${src}&q=75&w=${Math.min(width, 800)}`);
        }
      }
    };
    img.src = 'data:image/webp;base64,UklGRjoIAABXRUJQ';
  }, [src, width]);

  return (
    <picture>
      {/* WebP format for modern browsers */}
      <source 
        srcSet={`${src}${src.includes('unsplash') ? '&' : '?'}fm=webp&q=75&w=500 1x, ${src}${src.includes('unsplash') ? '&' : '?'}fm=webp&q=75&w=1000 2x`}
        type="image/webp"
      />
      {/* Fallback JPEG */}
      <source 
        srcSet={`${src}${src.includes('unsplash') ? '&' : '?'}q=75&w=500 1x, ${src}${src.includes('unsplash') ? '&' : '?'}q=75&w=1000 2x`}
        type="image/jpeg"
      />
      <img 
        src={imageSrc || src}
        alt={alt}
        width={width}
        height={height}
        loading={props.loading || "lazy"}
        decoding="async"
        {...props}
      />
    </picture>
  );
}
