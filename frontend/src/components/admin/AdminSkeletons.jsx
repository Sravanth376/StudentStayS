export function StatsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
      {Array.from({ length: 4 }).map((_, idx) => (
        <div key={idx} className="bg-white border border-gray-200 rounded-3xl p-5 h-24 flex items-center justify-between">
          <div className="space-y-2.5 w-2/3">
            <div className="h-3 bg-gray-200 rounded-md w-3/4"></div>
            <div className="h-6 bg-gray-200 rounded-md w-1/2"></div>
          </div>
          <div className="h-12 w-12 bg-gray-200 rounded-2xl"></div>
        </div>
      ))}
    </div>
  );
}

export function TableSkeleton() {
  return (
    <div className="border border-gray-200 rounded-3xl overflow-hidden bg-white animate-pulse">
      <div className="bg-gray-50 h-12 border-b border-gray-200 flex items-center px-6 gap-4">
        {Array.from({ length: 5 }).map((_, idx) => (
          <div key={idx} className="h-4 bg-gray-200 rounded-md flex-1"></div>
        ))}
      </div>
      <div className="divide-y divide-gray-150">
        {Array.from({ length: 5 }).map((_, rIdx) => (
          <div key={rIdx} className="h-16 flex items-center px-6 gap-4">
            {Array.from({ length: 5 }).map((_, cIdx) => (
              <div key={cIdx} className="h-3 bg-gray-200 rounded-md flex-1"></div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-pulse">
      {Array.from({ length: 2 }).map((_, idx) => (
        <div key={idx} className="bg-white border border-gray-200 rounded-3xl p-6 h-72 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded-md w-1/3"></div>
            <div className="h-3 bg-gray-200 rounded-md w-1/4"></div>
          </div>
          <div className="h-40 bg-gray-100 rounded-2xl w-full"></div>
        </div>
      ))}
    </div>
  );
}
