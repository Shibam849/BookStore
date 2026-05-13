import React from 'react'
import list from "../../public/list.json"
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import Cards from './Cards';

function FreeBook() {
    const filterData = list.filter((data)=>data.category==="free");
  

  return (
    <>
    <div  className="max-w-screen-2xl container mx-auto md:px-20 px-4">
        <h1 className="text-xl font-semibold pb-2 ">
          Free Books Available
        </h1>
        <p>lorem ipsum dolor sit amet</p>
    </div>
    <div className="max-w-screen-2xl container  mx-auto md:px-20 px-4">
       <Swiper className='z-[0]'
      spaceBetween={100}
      slidesPerView={3}
      
    >
      {filterData.map((item)=>(
        <SwiperSlide>
          <Cards item={item} key={item.id} />
        </SwiperSlide>
      ))}
      
    </Swiper>
    </div>
  
    </>
  )
}

export default FreeBook