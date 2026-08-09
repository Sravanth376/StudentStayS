function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div key={idx} className="bg-white border border-gray-200 rounded-2xl overflow-hidden h-[390px] flex flex-col justify-between">
          <div className="h-48 w-full bg-gray-200"></div>
          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <div className="h-5 w-2/3 bg-gray-200 rounded-lg"></div>
                <div className="h-5 w-12 bg-gray-200 rounded-lg"></div>
              </div>
              <div className="h-4 w-1/2 bg-gray-200 rounded-lg"></div>
              <div className="h-10 w-full bg-gray-200 rounded-xl"></div>
            </div>
            <div className="flex justify-between items-center pt-2">
              <div className="space-y-1 w-1/3">
                <div className="h-3 w-8 bg-gray-200 rounded-md"></div>
                <div className="h-5 w-16 bg-gray-200 rounded-lg"></div>
              </div>
              <div className="flex gap-2">
                <div className="h-8 w-12 bg-gray-200 rounded-xl"></div>
                <div className="h-8 w-12 bg-gray-200 rounded-xl"></div>
                <div className="h-8 w-12 bg-gray-200 rounded-xl"></div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default LoadingSkeleton;
