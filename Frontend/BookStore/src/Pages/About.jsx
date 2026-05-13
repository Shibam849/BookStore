import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'

function About() {
  return (
    <>
    <Navbar />
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 py-20 dark:bg-slate-900 dark:text-white min-h-screen">

        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            About Our BookStore
          </h1>

          <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Welcome to our online bookstore platform — a modern and user-friendly
            web application designed for book lovers and learners. This project
            provides a seamless experience for exploring, discovering, and accessing
            a wide variety of books across different categories.
          </p>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Left Section */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1512820790803-83ca734da794"
              alt="BookStore"
              className="rounded-xl shadow-lg w-full"
            />
          </div>

          {/* Right Section */}
          <div className="space-y-6">

            <div>
              <h2 className="text-2xl font-semibold mb-2">
                Project Overview
              </h2>

              <p className="text-gray-600 dark:text-gray-300">
                This bookstore project is built using React, Tailwind CSS,
                and DaisyUI to create a responsive and visually appealing
                user interface. Users can browse books, explore course sections,
                and interact with a modern web experience optimized for both
                desktop and mobile devices.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-2">
                Features
              </h2>

              <ul className="list-disc pl-5 text-gray-600 dark:text-gray-300 space-y-2">
                <li>Responsive and modern UI design</li>
                <li>Dark mode functionality</li>
                <li>Interactive book cards and course pages</li>
                <li>Login and Signup forms</li>
                <li>Fast and optimized React components</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-2">
                Technologies Used
              </h2>

              <div className="flex flex-wrap gap-3">
                <span className="badge badge-primary">React</span>
                <span className="badge badge-secondary">Tailwind CSS</span>
                <span className="badge badge-accent">DaisyUI</span>
                <span className="badge badge-info">JavaScript</span>
              </div>
            </div>

          </div>
        </div>

      </div>

    
    <Footer />
    </>
  )
}

export default About