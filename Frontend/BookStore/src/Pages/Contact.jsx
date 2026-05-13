import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";

function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => console.log(data);
  return (
    <>
      <Navbar />
      <div className="flex h-screen items-center justify-center  shadow-md">
        <form 
          method="dialog">
        <Link
            to="/"
            className="btn btn-sm btn-circle btn-ghost absolute right-4 top-18  dark:bg-slate-700 dark:text-white border-gray-300 dark:border-slate-600"
          >
            ✕
          </Link>
          </form>
        <form
          
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5 border-[1px] shadow-lg p-8 rounded-lg w-[500px] dark:bg-slate-900 dark:text-white hover:shadow-2xl duration-300"
        >
          
          <div className="font-semibold  text-3xl">Contact Us</div>

          {/* Full Name */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">
               Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              className="w-full px-4 py-3 border rounded-lg outline-none bg-white dark:bg-slate-700 dark:text-white border-gray-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500"
              {...register("Name", { required: true })}
            />
            {errors.Name && (
              <span className="text-sm text-red-500">
                This field is required
              </span>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">
              Email
            </label>

            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-3 border rounded-lg outline-none bg-white dark:bg-slate-700 dark:text-white border-gray-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500"
              {...register("email", { required: true })}
            />
            {errors.email && (
              <span className="text-sm text-red-500">
                This field is required
              </span>
            )}
          </div>

          {/* Message */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">
              Message
            </label>

            <input
              type="text"
              placeholder="Type your message"
              className="w-full px-4 py-3 border rounded-lg outline-none bg-white dark:bg-slate-700 dark:text-white border-gray-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500"
              {...register("message", { required: true })}
            />
            {errors.message && (
              <span className="text-sm text-red-500">
                This field is required
              </span>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 rounded-lg duration-300"
          >
            Submit
          </button>

          
        </form>
      </div>
      <Footer />
    </>
  );
}

export default Contact;
