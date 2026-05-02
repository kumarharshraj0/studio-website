function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Header Skeleton */}
      <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl rounded-2xl bg-white/60 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(31,38,135,0.07)]">
        <div className="container mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between">
          {/* Logo */}
          <div className="h-6 w-24 md:w-32 bg-gray-200 rounded-lg animate-pulse" />

          {/* Nav Items */}
          <div className="hidden lg:flex items-center gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-3 w-16 bg-gray-100 rounded-full animate-pulse" style={{ animationDelay: `${i * 100}ms` }} />
            ))}
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <div className="h-10 w-28 bg-gray-900 rounded-full animate-pulse" />
          </div>
        </div>
      </header>

      {/* Hero Banner Skeleton */}
      <div className="w-full h-[400px] md:h-[600px] bg-gradient-to-br from-gray-100 via-gray-50 to-gray-100 animate-pulse relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skeleton-shimmer" />
      </div>

      {/* Section Title Skeleton */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-end mb-8">
          <div className="space-y-3">
            <div className="h-8 md:h-10 w-48 md:w-64 bg-gray-100 rounded-xl animate-pulse" />
            <div className="h-4 w-64 md:w-96 bg-gray-50 rounded-lg animate-pulse" style={{ animationDelay: '100ms' }} />
          </div>
          <div className="flex gap-2">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-gray-100 rounded-full animate-pulse" />
            <div className="w-8 h-8 md:w-10 md:h-10 bg-gray-100 rounded-full animate-pulse" style={{ animationDelay: '100ms' }} />
          </div>
        </div>

        {/* Category Cards Skeleton */}
        <div className="flex gap-4 overflow-hidden pb-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="min-w-[200px] md:min-w-[280px] h-[250px] md:h-[400px] bg-gray-100 rounded-2xl animate-pulse flex-shrink-0"
              style={{ animationDelay: `${i * 150}ms` }}
            />
          ))}
        </div>
      </div>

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
