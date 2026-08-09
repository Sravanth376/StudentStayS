import { FaInbox } from "react-icons/fa";

function EmptyState({ title, description, children }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50/50 px-6 py-16 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-indigo-500">
        <FaInbox className="h-7 w-7" />
      </div>

      <h3 className="mt-4 text-lg font-semibold text-gray-800">
        {title}
      </h3>

      {description && (
        <p className="mt-1 max-w-sm text-sm text-gray-500 mb-4">
          {description}
        </p>
      )}

      {children}
    </div>
  );
}

export default EmptyState;
