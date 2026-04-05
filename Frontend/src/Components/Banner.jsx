import React from 'react'
import Books from '../../public/Books.jpg'
function Banner() {
    return (
        <>
            <div className=' max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row'>
                <div className='order-2 md:order-1 w-full md:w-1/2 mt-12 md:mt-32'>
                    <div className='space-y-12 ' >
                        <h1 className='text-4xl text-bold'>Hello, Welcome here to learn something <span className='text-red-600'> new everyday!!!</span></h1>
                        <div className='text-xl'>
                            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Beatae perferendis quas similique voluptates at in quos odit accusantium voluptatem earum eaque animi, fuga voluptate ullam, repellendus impedit minus adipisci veritatis!</p></div>
                    </div>
                    <label className="floating-label mt-3 ">
                        <input type="text" placeholder="Enter your Email" className="input input-md" />
                    </label>
                    <button className="btn bg-black text-white px-3 mt-3">Search</button>
                </div >

                <div className='order-1 w-full md:w-1/2'>
                    <img src={Books} />
                </div>
            </div>
        </>
    )
}

export default Banner
