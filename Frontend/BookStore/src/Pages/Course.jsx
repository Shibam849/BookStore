import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import list from "../../public/list.json";
import Cards from "../Components/Cards";
import { Link } from "react-router-dom";  
function Course() {
  return (
    <>
      <Navbar />
      <div className="max-w-screen-2xl container  mx-auto md:px-20 px-4 dark:bg-slate-900 dark:text-white ">
        <div className="mt-18 items-center justify-center text-center ">
          <h1 className="text-2xl font-semibold md:text-4xl">
            Explore Our Courses and Build Your Future
          </h1>
          <p className="mt-12">
            Discover a wide range of professionally designed courses created to
            help you develop practical skills and expand your knowledge. Whether
            you are starting your learning journey or looking to advance your
            career, our courses provide high-quality content, expert guidance,
            and real-world learning experiences. Learn at your own pace, gain
            industry-relevant knowledge, and take the next step toward achieving
            your academic and professional goals.
          </p>
          <Link to="/">
          <button className="bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 mt-6">Back</button>
</Link>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 ">
          {
             list.map((item)=>(
              <Cards key={item.id} item={item} />
             ))
          }
        </div>


      </div>

      <Footer />
    </>
  );
}

export default Course;
