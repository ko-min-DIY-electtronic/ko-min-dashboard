import { MdArrowBackIosNew, MdArrowForwardIos } from "react-icons/md";

const Pagination = ({
  page = 1,
  limit = 10,
  totalCount = 0,
  totalPages = 0,
  onPageChange,
  onLimitChange,
  limitOptions = [10, 25, 50, 100],
  itemLabel = "Items",
}) => {
  const safeTotalPages =
    totalPages || (totalCount > 0 ? Math.ceil(totalCount / limit) : 0);
  const startIndex = totalCount === 0 ? 0 : (page - 1) * limit + 1;
  const endIndex = Math.min(page * limit, totalCount);

  if (totalCount === 0 && !onLimitChange) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mt-6">
      {onLimitChange ? (
        <div className="flex items-center space-x-2">
          <span className="hidden lg:block text-sm text-gray-700">View</span>
          <select
            value={limit}
            onChange={(e) => onLimitChange(Number(e.target.value))}
            className="border border-gray-300 rounded px-2 lg:px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            {limitOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      ) : (
        <div />
      )}

      <div className="flex items-center space-x-4">
        <span className="hidden lg:block text-sm text-gray-700">
          {startIndex} - {endIndex} of {totalCount} {itemLabel}
        </span>

        {safeTotalPages > 1 && (
          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={() => onPageChange(Math.max(1, page - 1))}
              disabled={page <= 1}
              className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="hidden lg:block">Previous</span>
              <span className="lg:hidden">
                <MdArrowBackIosNew className="w-4 h-5" />
              </span>
            </button>

            <div className="flex space-x-1">
              {[...Array(Math.min(5, safeTotalPages))].map((_, index) => {
                const startPage = Math.max(
                  1,
                  Math.min(page - 2, safeTotalPages - 4)
                );
                const pageNum = startPage + index;
                if (pageNum > safeTotalPages) return null;

                return (
                  <button
                    type="button"
                    key={pageNum}
                    onClick={() => onPageChange(pageNum)}
                    className={`px-3 py-1 text-sm border rounded ${
                      page === pageNum
                        ? "bg-blue-500 text-white border-blue-500"
                        : "border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onPageChange(Math.min(safeTotalPages, page + 1))}
              disabled={page >= safeTotalPages}
              className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="hidden lg:block">Next</span>
              <span className="lg:hidden">
                <MdArrowForwardIos />
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Pagination;
