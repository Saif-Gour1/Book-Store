import React from 'react'

function Cards({ item }) {
    if (!item) return null;
    console.log(item);

    return (
        <div className='my-3 px-5 p-3'>
            <div className="card bg-base-100 w-90 h-50 px-4 shadow-xl hover:scale-105 duration-200 border border-gray-300 dark:border-white-300">
                <figure>
                    <img
                        src={item?.image}

                        alt="course" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">
                        {item.name}
                        <div className="badge badge-secondary">{item.category}</div>
                    </h2>
                    <p>{item.title}</p>
                    <div className="card-actions justify-between">
                        <div className="btn btn-sm rounded-full">${item.price}</div>
                        <div className="rounded-full btn btn-sm ">Buy Now</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cards
