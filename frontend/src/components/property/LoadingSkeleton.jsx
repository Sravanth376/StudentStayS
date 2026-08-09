export function LoadingSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10 animate-pulse space-y-8">
      <div className="h-8 w-1/3 bg-gray-200 rounded-lg"></div>
      <div className="aspect-[21/9] w-full bg-gray-200 rounded-3xl"></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <div className="h-6 w-1/4 bg-gray-200 rounded-md"></div>
          <div className="h-32 w-full bg-gray-200 rounded-2xl"></div>
          <div className="h-20 w-full bg-gray-200 rounded-2xl"></div>
        </div>
        <div className="h-[280px] bg-gray-200 rounded-3xl"></div>
      </div>
    </div>
  );
}

export function ReviewSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-pulse mt-4">
      {Array.from({ length: 2 }).map((_, idx) => (
        <div key={idx} className="border border-gray-150 p-5 rounded-2xl h-36 bg-gray-50 flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <div className="space-y-1 w-1/2">
              <div className="h-4 w-1/2 bg-gray-200 rounded-md"></div>
              <div className="h-3 w-1/3 bg-gray-200 rounded-md"></div>
            </div>
            <div className="h-4 w-10 bg-gray-200 rounded-md"></div>
          </div>
          <div className="space-y-2">
            <div className="h-3 w-full bg-gray-200 rounded-md"></div>
            <div className="h-3 w-3/4 bg-gray-200 rounded-md"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function SimilarPropertiesSkeleton() {
  return (
    <div className="flex gap-6 overflow-x-auto pb-4 animate-pulse mt-4">
      {Array.from({ length: 3 }).map((_, idx) => (
        <div key={idx} className="flex-shrink-0 w-72 bg-gray-50 border border-gray-205 rounded-2xl h-[280px] flex flex-col justify-between overflow-hidden">
          <div className="h-40 w-full bg-gray-200"></div>
          <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <div className="h-4 w-2/3 bg-gray-200 rounded-md"></div>
              <div className="h-4 w-8 bg-gray-200 rounded-md"></div>
            </div>
            <div className="h-3 w-1/3 bg-gray-200 rounded-md"></div>
            <div className="h-4 w-full bg-gray-200 rounded-md pt-2"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default LoadingSkeleton;
