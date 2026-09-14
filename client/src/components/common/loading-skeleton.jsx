function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-white font-sans">


      {/* Products Grid Skeleton */}
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <div className="h-8 w-56 bg-gray-100 rounded-xl animate-pulse mx-auto mb-3" />
          <div className="h-4 w-80 bg-gray-50 rounded-lg animate-pulse mx-auto" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-5">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
            <div key={i} className="space-y-3" style={{ animationDelay: `${i * 80}ms` }}>
              <div className="aspect-square bg-gray-100 rounded-2xl animate-pulse" />
              <div className="space-y-2 px-1">
                <div className="h-4 w-3/4 bg-gray-100 rounded-lg animate-pulse" />
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <div key={s} className="w-3 h-3 bg-gray-100 rounded-sm animate-pulse" />
                  ))}
                </div>
                <div className="h-4 w-1/3 bg-gray-100 rounded-lg animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shimmer animation CSS */}
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .skeleton-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
}

export default LoadingSkeleton;
