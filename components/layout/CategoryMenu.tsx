export default function CategoryMenu() {
  const categories = [
    "Mobiles",
    "Cars",
    "Bikes",
    "Electronics",
    "Property",
    "Fashion",
    "Jobs",
    "Services",
  ];

  return (
    <div className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-4 py-3">
        {categories.map((category) => (
          <button
            key={category}
            className="whitespace-nowrap text-sm font-medium text-gray-600 transition hover:text-blue-600"
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}