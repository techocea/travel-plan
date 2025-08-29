"use client";

import Image from "next/image";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Location, sriLankanLocations } from "./data";
import CategoryFilter from "@/components/CategoryFilter";
import LocationCard from "@/components/LocationCard";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(
    null
  );

  const filteredLocations = useMemo(() => {
    let filtered = sriLankanLocations;

    //Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(
        (location) => location.category === selectedCategory
      );
    }

    //Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (location) =>
          location.name.toLowerCase().includes(query) ||
          location.description.toLowerCase().includes(query) ||
          location.shortDescription.toLowerCase().includes(query) ||
          location.address.toLowerCase().includes(query) ||
          location.highlights.some((highlight) =>
            highlight.toLowerCase().includes(query)
          )
      );
    }

    return filtered;
  }, [searchQuery, selectedCategory]);

  const handleSearchQuery = (query: string) => {
    setSearchQuery(query);
  };

  const handleCategoryChange = (category: string | null) => {
    setSelectedCategory(category);
  };

  const handleLocationClick = (location: Location) => {
    setSelectedLocation(location);
  };

  return (
    <>
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/hero.jpg"
            fill
            alt="Beautiful Sri Lankan landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#36d399] to-[#0292f2] opacity-50" />
          <div className="relative z-10 flex flex-col h-full items-center justify-center text-center text-white px-4 max-w-4xl mx-auto w-full">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
              Discover the Pearl of the
              <span className="block bg-gradient-to-r from-[#f8c630] to-[#f97015] bg-clip-text text-transparent">
                Indian Ocean
              </span>
            </h1>

            <p className="text-lg md:text-xl mb-8 text-white/90 max-w-2xl mx-auto">
              Explore Sri Lanka's most breathtaking destinations, from ancient
              ruins to pristine beaches, vibrant markets to serene temples.
            </p>

            <div className="max-w-2xl w-full border">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-black w-5 h-5" />
                <input
                  placeholder="Search for places, restaurants, attractions..."
                  value={searchQuery}
                  onChange={(e) => handleSearchQuery(e.target.value)}
                  className="pl-12 pr-4 h-14 text-lg bg-white text-gray-500 border-0 shadow-glow outline-0 w-full"
                />
                <button className="absolute bg-black right-2 top-2 h-10 px-6 cursor-pointer hover:opacity-75">
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-12">
        {/* Category Filter */}
        <div className="container mx-auto px-4">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />
        </div>

        <div className="container mx-auto px-4 pb-12">
          <div className="flex flex-col items-center justify-between mb-6">
            <div className="flex items-start w-full pt-6">
              <p className="text-muted-foreground">
                {filteredLocations.length}{" "}
                {filteredLocations.length === 1 ? "place" : "places"} found
                {searchQuery && ` for "${searchQuery}"`}
              </p>
            </div>

            {/* No Results */}
            {filteredLocations.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold mb-2">No places found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search or browse different categories
                </p>
              </div>
            )}
          </div>

          {/* Location Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLocations.map((location) => (
              <LocationCard
                key={location.id}
                location={location}
                onLocationClick={handleLocationClick}
                // onWishlistToggle={handleWishlistToggle}
                // isWishlisted={wishlist.has(location.id)}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
