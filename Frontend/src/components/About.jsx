import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

function About() {
  return (
    <>
      <Navbar />

      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 mt-28 dark:text-white">

        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold">
            About <span className="text-pink-500">Our BookStore</span>
          </h1>
          <p className="mt-4 text-gray-500">
            Discover stories, knowledge and inspiration through books.
          </p>
        </div>

        {/* Section 1 */}
        <div className="grid md:grid-cols-2 gap-10 items-center mb-16">
          <div>
            <h2 className="text-2xl font-semibold mb-4">📚 Who We Are</h2>
            <p className="text-gray-600 dark:text-gray-300">
              BookStore is a platform created especially for people who love
              reading. Our website provides a simple way to explore different
              kinds of books from multiple genres including fiction,
              educational, motivational and many more.
            </p>

            <p className="text-gray-600 dark:text-gray-300 mt-3">
              We believe books are the best source of knowledge and imagination.
              Our goal is to create a place where readers can easily find books
              that inspire them and help them grow.
            </p>
          </div>

          <img
            src="https://images.unsplash.com/photo-1512820790803-83ca734da794"
            alt="books"
            className="rounded-xl shadow-lg"
          />
        </div>

        {/* Section 2 */}
        <div className="grid md:grid-cols-2 gap-10 items-center mb-16">
          <img
            src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d"
            alt="library"
            className="rounded-xl shadow-lg"
          />

          <div>
            <h2 className="text-2xl font-semibold mb-4">🎯 Our Mission</h2>
            <p className="text-gray-600 dark:text-gray-300">
              Our mission is to make reading simple, enjoyable and accessible
              for everyone. We want students, learners and book lovers to
              explore books without difficulty.
            </p>

            <p className="text-gray-600 dark:text-gray-300 mt-3">
              Reading improves creativity, knowledge and thinking ability.
              Through this platform we encourage people to build a habit of
              reading.
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-10">
            Why Choose Our BookStore
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-semibold mb-3">📖 Huge Collection</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Explore a wide variety of books including fiction,
                self-development, educational and many more categories.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-semibold mb-3">⚡ Easy to Use</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Our platform is simple and user-friendly so readers can easily
                search and discover books they love.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-semibold mb-3">🌍 For Everyone</h3>
              <p className="text-gray-600 dark:text-gray-300">
                This website is designed for students, learners and book lovers
                who want to improve knowledge through reading.
              </p>
            </div>

          </div>
        </div>

        {/* Last Section */}
        <div className="text-center mb-16">
          <h2 className="text-2xl font-semibold mb-4">❤️ Our Vision</h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We believe books have the power to change lives. Our vision is to
            build a community of readers where people can explore knowledge,
            discover new ideas and grow through reading.
          </p>
        </div>

      </div>

      <Footer />
    </>
  );
}

export default About;