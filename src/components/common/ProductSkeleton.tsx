'use client';

export function ProductCardSkeleton() {
  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-sm h-full flex flex-col animate-pulse">
      {/* Image skeleton */}
      <div className="w-full aspect-4/3 bg-gray-700" />

      {/* Content skeleton */}
      <div className="p-6 flex flex-col grow">
        {/* Title skeleton */}
        <div className="h-6 bg-gray-700 rounded mb-2 w-3/4" />

        {/* Description skeleton */}
        <div className="space-y-2 mb-4 grow">
          <div className="h-4 bg-gray-700 rounded w-full" />
          <div className="h-4 bg-gray-700 rounded w-4/5" />
        </div>

        {/* Price and button skeleton */}
        <div className="flex items-center justify-between gap-4 mt-auto">
          <div className="h-6 bg-gray-700 rounded w-20" />
          <div className="h-10 bg-[#FF8533]/30 rounded-lg w-32" />
        </div>
      </div>
    </div>
  );
}

export function ProductsGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
