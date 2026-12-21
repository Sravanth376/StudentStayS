import { useEffect, useState, useCallback } from "react";
import { getProperties, getFavorites } from "@/services/propertyService";
import { useAuth } from "@/context/AuthContext";
import ListingCard from "./ListingCard";
import { 
  ListingSkeletonCard, 
  EmptyStateView, 
  PaginationControls 
} from "./PropertiesSharedComponents";

function PropertiesGrid({ searchParams, onReset }) {
  const { isAuthenticated } = useAuth();
  const [properties, setProperties] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrev, setHasPrev] = useState(false);

  // Load user saved bookmarks
  const loadFavorites = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const data = await getFavorites();
      setFavorites(data.results || data || []);
    } catch (err) {
      console.error("Error loading favorites list:", err);
    }
  }, [isAuthenticated]);

  // Load properties based on page and filters
  const loadGridProperties = useCallback(async () => {
    try {
      setLoading(true);
      
      const apiFilters = { page };
      if (searchParams.city) apiFilters.city = searchParams.city.trim();
      if (searchParams.property_type) {
        apiFilters.property_type = searchParams.property_type.toUpperCase();
      }
      if (searchParams.gender) {
        apiFilters.gender = searchParams.gender.toUpperCase();
      }
      if (searchParams.max_rent) apiFilters.max_rent = searchParams.max_rent;
      if (searchParams.verified) apiFilters.verified = searchParams.verified;
      if (searchParams.max_distance_km) apiFilters.max_distance_km = searchParams.max_distance_km;
      if (searchParams.ordering) apiFilters.ordering = searchParams.ordering;
      if (Array.isArray(searchParams.amenities) && searchParams.amenities.length > 0) {
        apiFilters.amenities = searchParams.amenities.join(",");
      }
      if (searchParams.lat && searchParams.lng) {
        apiFilters.lat = searchParams.lat;
        apiFilters.lng = searchParams.lng;
      }

      const data = await getProperties(apiFilters);
      
      // DRF PageNumberPagination wraps payload in results/count/next/previous
      if (data && data.results) {
        setProperties(data.results);
        setTotalCount(data.count || 0);
        setHasNext(!!data.next);
        setHasPrev(!!data.previous);
      } else {
        setProperties(data || []);
        setTotalCount(Array.isArray(data) ? data.length : 0);
        setHasNext(false);
        setHasPrev(false);
      }
    } catch (error) {
      console.error("Failed to load search properties:", error);
      setProperties([]);
      setTotalCount(0);
    } finally {
      setLoading(false);
    }
  }, [searchParams, page]);

  // Sync properties queries
  useEffect(() => {
    loadGridProperties();
  }, [loadGridProperties]);

  // Sync favorites on mount
  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [searchParams]);

  const handleToggleSaved = (id, saved) => {
    if (saved) {
      setFavorites((prev) => [...prev, { id }]);
    } else {
      setFavorites((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  if (loading) {
    return (
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <ListingSkeletonCard key={idx} />
          ))}
        </div>
      </section>
    );
  }

  if (properties.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-6 py-16">
        <EmptyStateView onClear={onReset} />
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-12 transition-colors duration-300">
      
      {/* Cards Grid list */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 animate-in fade-in duration-300">
        {properties.map((property) => {
          const isSaved = favorites.some((fav) => fav.id === property.id);
          return (
            <ListingCard
              key={property.id}
              property={property}
              isSaved={isSaved}
              onToggleSaved={handleToggleSaved}
            />
          );
        })}
      </div>

      {/* Pagination component */}
      <PaginationControls
        page={page}
        hasNext={hasNext}
        hasPrev={hasPrev}
        onPageChange={handlePageChange}
        total={totalCount}
      />

    </section>
  );
}

export default PropertiesGrid;