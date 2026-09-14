import { memo, useState, useEffect } from 'react';
import AnimatedHeading from '../common/animated-heading';
import { ChevronLeft, ChevronRight } from 'lucide-react';

function HeroBanner({ featureImageList, currentSlide = 0, setCurrentSlide, navigate }) {
  const [imageLoaded, setImageLoaded] = useState(false);

  const defaultTitles = [
    { preTitle: 'STREETWEAR REIMAGINED', title: 'Urban Architecture', cta: 'Explore Collection' },
    { preTitle: 'EXCLUSIVE DESIGNS', title: 'Premium Comfort', cta: 'Explore Collection' },
    { preTitle: 'SEASONAL PICKS', title: 'Summer Essentials', cta: 'Explore Collection' }
  ];

  const slides = featureImageList && featureImageList.length > 0
    ? featureImageList.map((feature, idx) => ({
        id: feature._id || idx,
        image: feature.image,
        preTitle: feature.preTitle || defaultTitles[idx % defaultTitles.length].preTitle,
        title: feature.title || defaultTitles[idx % defaultTitles.length].title,
        cta: feature.cta || defaultTitles[idx % defaultTitles.length].cta
      }))
    : [];

  const handlePrevious = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [setCurrentSlide]);

  const getOptimizedImage = (url, width) => {
    if (!url) return '';
    const secureUrl = url.replace('http://', 'https://');
    if (secureUrl.includes('unsplash.com')) {
      // Ensure we use the requested width, and add webp/auto formatting
      return secureUrl.replace(/w=\d+/, `w=${width}`).replace(/q=\d+/, 'q=60').includes('fm=webp') 
        ? secureUrl.replace(/w=\d+/, `w=${width}`).replace(/q=\d+/, 'q=60') 
        : `${secureUrl}&fm=webp&q=60&w=${width}`;
    }
    if (secureUrl.includes('cloudinary.com')) {
      // Add auto format, auto quality, and width to Cloudinary URLs
      if (!secureUrl.includes('/upload/q_auto')) {
        return secureUrl.replace('/upload/', `/upload/f_auto,q_auto,w_${width}/`);
      }
    }
    return secureUrl;
  };

  if (slides.length === 0) return null;

  const slide = slides[currentSlide];
  if (!slide) return null;

  return (
    <div className="px-3 sm:px-6 md:px-10 lg:px-16 pt-1 pb-3 md:pb-6 w-full animate-slide-up">
      <div className="relative w-full h-[380px] sm:h-[450px] md:h-[550px] rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-gray-900 shadow-2xl">
        {/* Image */}
        <img
          src={getOptimizedImage(slide.image, 800)}
          srcSet={`${getOptimizedImage(slide.image, 600)} 600w, ${getOptimizedImage(slide.image, 1200)} 1200w`}
          sizes="(max-width: 600px) 600px, 1200px"
          alt={slide.title}
          className="w-full h-full object-cover opacity-80"
          onLoad={() => setImageLoaded(true)}
          fetchpriority="high"
          loading="eager"
          decoding="async"
        />

        {/* Gradient Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70" />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4 z-10">
          <p className="text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase mb-4 animate-slide-down text-white drop-shadow-md">
            {slide.preTitle}
          </p>
          <AnimatedHeading 
            as="h1" 
            text={slide.title} 
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium mb-10 tracking-tight drop-shadow-lg" 
          />
          <button
            onClick={() => navigate('/listing')}
            className="px-6 py-3 md:px-8 md:py-3.5 bg-black/40 backdrop-blur-md border border-white/20 text-white text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-black/60 transition-all duration-300 animate-scale-in flex items-center gap-2"
          >
            {slide.cta} <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Navigation Buttons (Hidden on mobile for cleaner look) */}
        <button
          onClick={handlePrevious}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 border border-white/20 backdrop-blur-sm text-white p-3 rounded-full transition-colors hidden md:block"
          aria-label="Previous slide"
        >
          <ChevronLeft size={24} />
        </button>

        <button
          onClick={handleNext}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 border border-white/20 backdrop-blur-sm text-white p-3 rounded-full transition-colors hidden md:block"
          aria-label="Next slide"
        >
          <ChevronRight size={24} />
        </button>

        {/* Dashes Navigation */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-[3px] rounded-full transition-all duration-300 ${
                idx === currentSlide ? 'w-8 md:w-12 bg-white' : 'w-4 md:w-6 bg-white/30 hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default memo(HeroBanner);
