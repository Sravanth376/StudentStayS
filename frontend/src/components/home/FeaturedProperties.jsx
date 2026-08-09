import { useEffect, useState } from "react";
import PropertyCard from "./PropertyCard";
import { getProperties } from "../../services/propertyService";

function FeaturedProperties({ searchParams = {} }) {

  const [properties, setProperties] = useState([]);

  useEffect(() => {
    const loadProperties = async () => {
      try {
        // Build filters for backend
        const apiFilters = {};
        if (searchParams.city) apiFilters.city = searchParams.city.trim();
        if (searchParams.property_type && searchParams.property_type !== "Property Type") {
          apiFilters.property_type = searchParams.property_type.toUpperCase();
        }
        if (searchParams.gender && searchParams.gender !== "Gender") {
          apiFilters.gender = searchParams.gender.toUpperCase();
        }
        if (searchParams.max_rent) apiFilters.max_rent = searchParams.max_rent;

        const data = await getProperties(apiFilters);
        setProperties(data.results || data);
      } catch (error) {
        console.error(error);
      }
    };

    loadProperties();
  }, [searchParams]);

  return (
    <section className="mx-auto mt-24 max-w-7xl px-6">

      <h2 className="mb-10 text-center text-5xl font-bold">
        Featured Properties
      </h2>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

        {Array.isArray(properties) &&
            properties.map((property) => (
          <PropertyCard
            key={property.id}
            property={property}
          />
            ))
        }

      </div>

    </section>
  );
}

export default FeaturedProperties;