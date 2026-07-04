import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="flex w-full max-w-xl overflow-hidden rounded-lg border border-gray-300 bg-white">
      <input
        type="text"
        placeholder="Search products, mobiles, cars..."
        className="flex-1 px-4 py-3 outline-none"
      />

      <button className="flex items-center gap-2 bg-blue-600 px-5 text-white hover:bg-blue-700">
        <Search size={18} />
        Search
      </button>
    </div>
  );
}