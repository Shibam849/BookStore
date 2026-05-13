import React from 'react'

function Cards({item}) {
  return (
    <>
    <div className='max-w-screen-2xl container mx-auto md:px-20 px-3 mt-3  '>
        <div className="card bg-base-100 w-96 shadow-sm hover:shadow-lg duration-300 flex items-center justify-center hover:scale-105 duration-200 dark:bg-slate-900 dark:text-white dark:border ">
  <figure>
    <img className="w-full h-full object-cover mt-5 rounded-lg"
      src={item.image}
      alt={item.title} />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      {item.name}
      <div className="badge badge-secondary">{item.category}</div>
    </h2>
    <p>{item.author}</p>
    <p className="badge badge-outline">${item.price}</p>
    <div className="card-actions justify-end">
      
      <div className="badge badge-outline hover:bg-pink-500 hover:text-white px-2 py-1 duration-300">Buy Now</div>
    </div>
  </div>
</div>
    </div>
    </>
  )
}

export default Cards