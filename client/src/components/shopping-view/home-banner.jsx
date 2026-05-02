import { Button } from "@/components/ui/button";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

function HomeBanner({ featureImageList, currentSlide, setCurrentSlide }) {
  if (!featureImageList || featureImageList.length === 0) {
    return (
      <div className="relative w-full h-[600px] bg-gradient-to-br from-gray-100 via-gray-50 to-gray-100 animate-pulse">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="space-y-4 text-center">
            <div className="h-8 w-48 bg-gray-200 rounded-xl mx-auto animate-pulse" />
            <div className="h-4 w-64 bg-gray-100 rounded-lg mx-auto animate-pulse" style={{ animationDelay: '200ms' }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[600px] overflow-hidden">
      {featureImageList.map((slide, index) => (
        <img
          src={slide?.image}
          key={index}
          className={`${
            index === currentSlide ? "opacity-100" : "opacity-0"
          } absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000`}
        />
      ))}
      <Button
        variant="outline"
        size="icon"
        onClick={() => setCurrentSlide((prev) => (prev - 1 + featureImageList.length) % featureImageList.length)}
        className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white/80 rounded-full"
      >
        <ChevronLeftIcon className="w-4 h-4" />
      </Button>
      <Button
        variant="outline"
        size="icon"
        onClick={() => setCurrentSlide((prev) => (prev + 1) % featureImageList.length)}
        className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white/80 rounded-full"
      >
        <ChevronRightIcon className="w-4 h-4" />
      </Button>
    </div>
  );
}

export default HomeBanner;
