import React from "react";
import banner from "../../public/bookstore.png"

function Banner() {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10">
        <div className="order-2 md:order-1 w-full md:w-1/2 space-y-12 mt-12 md:mt-36">
          <h1 className="text-4xl font-bold">
            Every book on our shelves invites you to discover a new world of{" "}
            <span className="text-pink-500">ideas and imagination.</span>
          </h1>
          <p className="text-xl ">
            Step into a space where stories unfold, knowledge grows, and
            creativity finds its voice. Our collection is thoughtfully curated
            to offer something for every reader—whether you seek inspiration,
            learning, or pure escape. Each book holds the power to spark new
            thoughts, broaden perspectives, and leave a lasting impression long
            after the final page is turned.
          </p>

            <div className="join">
  <div>
    <label className="input validator join-item dark:bg-slate-900 dark:text-white border dark:border-gray-700">
      <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <g
          strokeLinejoin="round"
          strokeLinecap="round"
          strokeWidth="2.5"
          fill="none"
          stroke="currentColor"
        >
          <rect width="20" height="16" x="2" y="4" rx="2"></rect>
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
        </g>
      </svg>
      <input type="email" placeholder="mail@site.com" required />
    </label>
    <div className="validator-hint hidden">Enter valid email address</div>
  </div>
  <button className="btn btn-neutral join-item ml-4">Join</button>
</div>

        </div>
        <div className="order-1 w-full md:w-1/2 mt-12 md:mt-18">
        <img src={banner} alt="Banner" />
        </div>
      </div>
    </>
  );
}

export default Banner;
