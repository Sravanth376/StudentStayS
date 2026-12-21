import { useState } from "react";
import { Link } from "react-router-dom";
import PropertiesHeader from "./PropertiesHeader";
import PropertiesFilter from "./PropertiesFilter";
import PropertiesGrid from "./PropertiesGrid";

function Properties() {
  const [filters, setFilters] = useState({
    city: "",
    property_type: "",
    gender: "",
    max_rent: "",
    verified: "",
    max_distance_km: "",
    ordering: "",
    amenities: [],
    lat: "",
    lng: "",
  });
  
  const [searchParams, setSearchParams] = useState({});

  const handleSearch = () => {
    setSearchParams(filters);
  };

  const handleReset = () => {
    const emptyFilters = {
      city: "",
      property_type: "",
      gender: "",
      max_rent: "",
      verified: "",
      max_distance_km: "",
      ordering: "",
      amenities: [],
      lat: "",
      lng: "",
    };
    setFilters(emptyFilters);
    setSearchParams(emptyFilters);
  };

  return (
    <div className="bg-background min-h-screen flex flex-col justify-between transition-colors duration-300">
      
      <div>
        {/* V2 Hero */}
        <PropertiesHeader />
        
        {/* Floating Search */}
        <PropertiesFilter 
          filters={filters} 
          setFilters={setFilters} 
          onSearch={handleSearch} 
        />
        
        {/* Listings Grid */}
        <PropertiesGrid 
          searchParams={searchParams} 
          onReset={handleReset} 
        />
      </div>

      {/* Marketplace Footer */}
      <footer className="bg-card border-t border-border py-12 text-slate-500 dark:text-slate-400 text-xs font-semibold select-none transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-6 grid gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <h4 className="text-sm font-black text-foreground tracking-tight">StudentStay</h4>
            <p className="leading-relaxed">
              Premium student accommodation marketplace. Find and book verified PGs, hostels, and rooms instantly.
            </p>
          </div>
          <div>
            <h5 className="font-extrabold uppercase tracking-widest text-[10px] text-slate-400 dark:text-slate-550 mb-3">Explore Stays</h5>
            <ul className="space-y-2.5">
              <li><button onClick={handleReset} className="hover:underline cursor-pointer">Browse All</button></li>
              <li><Link to="/properties?property_type=PG" className="hover:underline">Student PGs</Link></li>
              <li><Link to="/properties?property_type=HOSTEL" className="hover:underline">Co-living Hostels</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-extrabold uppercase tracking-widest text-[10px] text-slate-400 dark:text-slate-550 mb-3">Support</h5>
            <ul className="space-y-2.5">
              <li><Link to="/profile" className="hover:underline">Host Support</Link></li>
              <li><Link to="/student/dashboard" className="hover:underline">Booking Applications</Link></li>
              <li><Link to="/wishlist" className="hover:underline">Saved Wishlist</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-extrabold uppercase tracking-widest text-[10px] text-slate-400 dark:text-slate-555 mb-3">Platform</h5>
            <p className="leading-relaxed mb-3">
              Designed with Airbnb & Stripe aesthetics.
            </p>
            <p className="text-[10px] text-slate-400 dark:text-slate-550 font-normal">
              © {new Date().getFullYear()} StudentStay. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default Properties;