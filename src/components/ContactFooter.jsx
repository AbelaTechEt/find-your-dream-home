function ContactFooter() {
  return (
    <>
      {/* Contact Section */}
      <section className="bg-[#F8F8F6] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-gray-900 md:text-5xl">
              Do You Have Any Questions?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-gray-600">
              We are here to help you find your dream home. Contact our team and
              we will get back to you.
            </p>
          </div>

          {/* Contact Form */}
          <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-lg">
            <form className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block font-semibold text-gray-700"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-800"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block font-semibold text-gray-700"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email address"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-800"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block font-semibold text-gray-700"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-800"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-green-800 py-3 font-semibold text-white transition hover:bg-green-900"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-[#163B2B] px-6 py-14 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company Information */}
          <div>
            <h2 className="mb-4 text-3xl font-bold">Dwello</h2>
            <p className="max-w-xs text-sm leading-7 text-gray-300">
              Helping you discover and find the perfect place to call home.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-bold">Quick Links</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>
                <a href="#" className="hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="mb-5 text-lg font-bold">Contact Us</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>
                Email:{" "}
                <a
                  href="mailto:abelshibeshi89@gmail.com"
                  className="hover:text-white"
                >
                  abelshibeshi89@gmail.com
                </a>
              </li>

              <li>
                Phone:{" "}
                <a href="tel:+251918141831" className="hover:text-white">
                  +251 918 14 18 31
                </a>
              </li>

              <li>Ethiopia</li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="mb-5 text-lg font-bold">Follow Us</h3>
            <div className="flex flex-wrap gap-5 text-sm text-gray-300">
              <a href="#" className="hover:text-white">
                Facebook
              </a>
              <a href="#" className="hover:text-white">
                Instagram
              </a>
              <a href="#" className="hover:text-white">
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mx-auto mt-12 max-w-7xl border-t border-gray-500 pt-6 text-center text-sm text-gray-300">
          © 2026 Abell. All rights reserved.
        </div>
      </footer>
    </>
  );
}

export default ContactFooter;
