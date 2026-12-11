import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BannerCard from "./BannerCard";
import Pagination from "../utli/Pagination";

const BannerList = ({
  banners,
  loading,
  onBannerUpdate,
  pagination,
  page = 1,
  limit = 12,
  onPageChange,
  onLimitChange,
}) => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState("grid"); // "grid" or "list"

  const startIndex = (page - 1) * limit;
  const totalCount = pagination?.totalCount ?? banners.length;
  const totalPages = pagination?.total ?? Math.ceil(totalCount / limit);
  const currentBanners = banners;

  if (loading) {
    return (
      <div className="w-full mx-auto pt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse"
            >
              <div className="h-48 bg-gray-200"></div>
              <div className="p-4">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded mb-3"></div>
                <div className="h-3 bg-gray-200 rounded w-2/3"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (banners.length === 0) {
    return (
      <div className="w-full mx-auto pt-6">
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🎯</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No Banners Found
          </h3>
          <p className="text-gray-600 mb-6">
            Create your first banner to get started.
          </p>
          <button
            onClick={() => navigate("/banners/create")}
            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/80 transition-colors"
          >
            Create Banner
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full mx-auto pt-6">
      {/* View Controls */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-600">
            {totalCount} banner{totalCount !== 1 ? "s" : ""} found
          </span>
        </div>
      </div>

      {/* Banner Grid/List */}
      <div
        className={
          viewMode === "grid"
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            : "space-y-4"
        }
      >
        {currentBanners.map((banner, index) => (
          <BannerCard
            key={banner._id}
            banner={banner}
            index={startIndex + index}
            onBannerUpdate={onBannerUpdate}
          />
        ))}
      </div>

      {/* Pagination */}
      {onPageChange && (
        <Pagination
          page={pagination?.current || page}
          limit={limit}
          totalCount={totalCount}
          totalPages={totalPages}
          onPageChange={onPageChange}
          onLimitChange={onLimitChange}
          limitOptions={[12, 24, 48]}
          itemLabel="Banners"
        />
      )}
    </div>
  );
};

export default BannerList;
