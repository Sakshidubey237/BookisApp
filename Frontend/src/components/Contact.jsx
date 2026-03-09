import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Contact() {
  return (
    <>
      <Navbar />

      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 mt-28 dark:text-white">

        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold">
            Contact <span className="text-pink-500">Us</span>
          </h1>
          <p className="text-gray-500 mt-3">
            We'd love to hear from you. Send us a message anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Image Section */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1512820790803-83ca734da794"
              alt="books"
              className="rounded-xl shadow-lg"
            />
          </div>

          {/* Contact Form */}
          <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-md">

            <form className="space-y-4">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full border p-3 rounded-md outline-none"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full border p-3 rounded-md outline-none"
              />

              <textarea
                placeholder="Your Message"
                className="w-full border p-3 rounded-md outline-none h-32"
              ></textarea>

              <button className="bg-pink-500 text-white px-6 py-2 rounded-md hover:bg-pink-600 duration-300">
                Send Message
              </button>

            </form>

          </div>

        </div>

        {/* Extra Image Section */}
        <div className="grid md:grid-cols-2 gap-10 mt-16 items-center">

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              We Are Here To Help Readers
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              If you have any questions about books, courses or anything
              related to our platform, feel free to contact us. Our team
              will be happy to help you and guide you.
            </p>
          </div>

          <img
            src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d"
            alt="library"
            className="rounded-xl shadow-lg"
          />

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Contact;

