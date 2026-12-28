function SearchBar() {
  return (
    <div className="relative z-10 max-w-5xl mx-auto -mt-8 px-4">
      <div className="bg-white shadow-xl rounded-xl p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Location */}
        <div>
          <label className="block text-gray-500 text-sm mb-2">Location</label>

          <select className="w-full font-semibold text-gray-800 outline-none">
            <option>Select your city</option>
            <option>Addis Ababa</option>
            <option>Debre Markos</option>
            <option>Bahir Dar</option>
          </select>
        </div>

        {/* Property Type */}
        <div>
          <label className="block text-gray-500 text-sm mb-2">
            Property Type
          </label>

          <select className="w-full font-semibold text-gray-800 outline-none">
            <option>Choose property type</option>
            <option>Apartment</option>
            <option>Villa</option>
            <option>House</option>
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-gray-500 text-sm mb-2">
            Price Range
          </label>

          <select className="w-full font-semibold text-gray-800 outline-none">
            <option>Select price range</option>
            <option>$50,000 - $100,000</option>
            <option>$100,000 - $200,000</option>
            <option>$200,000+</option>
          </select>
        </div>

        {/* Search Button */}
        <div className="flex items-end">
          <button className="w-full bg-green-800 text-white py-3 rounded-lg hover:bg-green-900 transition">
            Search
          </button>
        </div>
      </div>
    </div>
  );
}

export default SearchBar;
