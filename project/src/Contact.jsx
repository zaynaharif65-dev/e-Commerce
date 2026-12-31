
import React from "react";

const Contact = () => {
  return (
    <div className="bg-[#faf9f7] px-[5%] py-14 text-gray-800">

      {/* Heading */}
      <div className="text-center mb-12">
        <p className="text-blue-700 text-sm font-semibold tracking-[3px]">
          GET IN TOUCH
        </p>

        <h1 className="text-4xl font-bold mt-3 mb-3">
          Contact Us
        </h1>

        <p className="text-gray-500 text-sm">
          We'd love to hear from you. Let us know how we can help!
        </p>
      </div>

      {/* Contact Content */}
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-sm p-6 md:p-10 flex flex-col md:flex-row gap-12">

        {/* Contact Information */}
        <div className="flex-1">
          <h2 className="text-2xl font-semibold mb-5">
            Let's Talk
          </h2>

          <p className="text-gray-500 text-sm leading-7 mb-8">
            Have a question about our products or need assistance
            with your order? Feel free to contact us.
          </p>

          <div className="space-y-6">
            <div>
              <h3 className="text-blue-700 font-semibold text-sm">
                Email
              </h3>
              <p className="text-gray-500 text-sm mt-1">
                support@aroma.com
              </p>
            </div>

            <div>
              <h3 className="text-blue-700 font-semibold text-sm">
                Phone
              </h3>
              <p className="text-gray-500 text-sm mt-1">
                +92 300 1234567
              </p>
            </div>

            <div>
              <h3 className="text-blue-700 font-semibold text-sm">
                Address
              </h3>
              <p className="text-gray-500 text-sm mt-1">
                Faisalabad, Pakistan
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form className="flex-1 flex flex-col gap-4">
          <h2 className="text-2xl font-semibold mb-2">
            Send Us a Message
          </h2>

          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 border border-gray-200 rounded-md outline-none focus:border-blue-600"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 border border-gray-200 rounded-md outline-none focus:border-blue-600"
            required
          />

          <input
            type="text"
            placeholder="Subject"
            className="w-full p-3 border border-gray-200 rounded-md outline-none focus:border-blue-600"
            required
          />

          <textarea
            rows="5"
            placeholder="Write your message..."
            className="w-full p-3 border border-gray-200 rounded-md outline-none focus:border-blue-600 resize-none"
            required
          />

          <button
            type="submit"
            className="bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-full transition duration-300"
          >
            Send Message
          </button>
        </form>

      </div>
    </div>
  );
};

export default Contact;
