function Navbar() {
  return (
    <nav className="w-full bg-[#F8F8F6] px-6 py-5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-3xl font-bold text-green-800">Dwello</h1>

        {/* Navigation Links */}
        <ul className="hidden md:flex items-center gap-10 text-gray-700 font-medium">
          <li>
            <a href="#" className="hover:text-green-800">
              Home
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-green-800">
              About Us
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-green-800">
              Service
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-green-800">
              Contact
            </a>
          </li>
        </ul>

        {/* Authentication Buttons */}
        <div className="flex items-center gap-5">
          <button className="font-medium text-gray-800">Login</button>

          <button className="bg-green-800 text-white px-6 py-3 rounded-lg hover:bg-green-900">
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
