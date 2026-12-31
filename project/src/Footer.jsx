
const Footer = () => {
  return (
    <footer className="bg-black text-white mt-10">

      <div className="w-full px-6 py-12">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Logo + About */}
          <div>
            <img
              src="/logo.jpg"
              alt="Logo"
              className="w-32 mb-5"
            />

            <p className="text-gray-400 leading-6">
              Your trusted online store for quality products
              at affordable prices.
            </p>
          </div>


          {/* Quick Links */}
          <div>
            <h2 className="text-xl font-semibold mb-5">
              Quick Links
            </h2>

            <div className="flex flex-col gap-3 text-gray-400">
              <a href="/" className="hover:text-indigo-600">
                Home
              </a>

              <a href="/shop" className="hover:text-indigo-600">
                Products
              </a>


              <a href="/contact" className="hover:text-indigo-600">
                Contact
              </a>
            </div>
          </div>


          {/* Contact */}
          <div>
            <h2 className="text-xl font-semibold mb-5">
              Contact Us
            </h2>

            <div className="text-gray-400 flex flex-col gap-3">
              <p>Email: example@gmail.com</p>
              <p>Phone: +92 300 1234567</p>
              <p>Pakistan</p>
            </div>
          </div>

        </div>


        {/* Bottom */}
        <div className="border-t border-gray-800 mt-10 pt-5 text-center">
          <p className="text-gray-500">
            © 2026 Your Store. All Rights Reserved.
          </p>
        </div>

      </div>

    </footer>
  );
};

export default Footer;