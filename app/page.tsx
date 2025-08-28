import { Search } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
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
                // value={searchQuery}
                // onChange={(e) => onSearch(e.target.value)}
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
  );
}
