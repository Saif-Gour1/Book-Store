import React from 'react'
import Cards from './Cards'
import list from '../../public/list.json'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'

function Course() {
    const [book, setBook] = useState([])
    useEffect(() => {
        const getBook = async () => {
            try {
                const res = await axios.get("http://localhost:8001/book")
                console.log(res.data);
                setBook(res.data)
            } catch (error) {
                console.log(error);

            }
        }
        getBook();
    }, [])
    return (
        <div className=' left-0 w-full z-50 max-w-screen-2xl container mx-auto md:px-20 px-4'>
            <div className='mt-28 items-center justify-center text-center '>
                <h1 className='text-2xl font-semibold md:text-4xl'>
                    We're delighted to have you <span className='text-red-600'> Here!:)</span>
                </h1>
                <p className='mt-6'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates officia ipsum excepturi laudantium enim quaerat aliquid. Neque culpa delectus, atque quia sint ipsam soluta aliquid? Omnis quam labore unde cumque.
                </p>
                <Link to='/'>
                    <button className='bg-red-600 text-white mt-8 text-2xl rounded-md px-2 py-1 hover:bg-red-800'>Back</button>
                </Link>
            </div>

            <div className='mt-12 grid grid-cols-4'>
                {
                    book.map((item) => (
                        <Cards key={item._id} item={item} />
                    ))
                }
            </div>
        </div>
    )
}

export default Course



// 2 - 53