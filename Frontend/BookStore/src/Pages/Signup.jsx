import React from 'react'
import { Link } from 'react-router-dom'
import { useForm } from "react-hook-form"

function Signup() {

        const {
            register,
            handleSubmit,
            formState: { errors },
          } = useForm()
        
          const onSubmit = (data) => console.log(data)

  return (
    <>
      <div className='flex h-screen items-center justify-center border-[2px] shadow-md'>

        <form method="dialog" onSubmit={handleSubmit(onSubmit)}className="space-y-5 border-[1px] shadow-lg p-8 rounded-lg w-[500px] dark:bg-slate-900 dark:text-white hover:shadow-2xl duration-300">

            <Link to="/" className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
              ✕
            </Link>
          <div className='font-semibold text-lg'>SignUp</div>

          {/* Full Name */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full px-4 py-3 border rounded-lg outline-none bg-white dark:bg-slate-700 dark:text-white border-gray-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500"
                {...register("fullName", { required: true })}
            />
            {errors.fullName && <span className="text-sm text-red-500">This field is required</span>}
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 border rounded-lg outline-none bg-white dark:bg-slate-700 dark:text-white border-gray-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500"
              {...register("email", { required: true })}
            />
            {errors.email && <span className="text-sm text-red-500">This field is required</span>}
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-3 border rounded-lg outline-none bg-white dark:bg-slate-700 dark:text-white border-gray-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500"
              {...register("password", { required: true })}
            />
            {errors.password && <span className="text-sm text-red-500">This field is required</span>}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 rounded-lg duration-300"
          >
            Sign Up
          </button>

          {/* Login Statement */}
          <p className="text-sm text-center text-gray-600 dark:text-gray-300">
            Already have an account?{" "}
            <Link to="/" className="text-blue-500 hover:underline cursor-pointer">
              Login
            </Link>
          </p>

        </form>

      </div>
    </>
  )
}

export default Signup