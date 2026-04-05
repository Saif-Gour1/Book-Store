import React from 'react'
import 'slick-carousel/slick/slick.css'
import "slick-carousel/slick/slick-theme.css"
import SliderModule from "react-slick";
import Cards from './Cards';
import axios from 'axios';
import { useState } from 'react';
import { useEffect } from 'react';
const Slider = SliderModule.default;


function FreeBook() {
    // const filterData = list.filter((data) => data.category === "free");
    const [book, setBook] = useState([])
useEffect(() => {
    const getBook = async () => {
        try {
            const res = await axios.get("http://localhost:8001/book")
          const data =   res.data.filter((data) => data.category === "free")
          console.log(data);
          
            setBook(data)
        } catch (error) {
            console.log(error);

        }
    }
    getBook();
}, [])

    var settings = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 3,
        initialSlide: 0,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    initialSlide: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };
    return (
        <>

            <div className='max-w-screen-2xl container mx-auto md:px-20 px-4 py-10'>
                <div>
                    <h1 className='font-semibold text-xl pb-2'>
                        Free Offered Courses</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Nulla, delectus itaque.
                        Doloremque quisquam optio hic iusto nesciunt ad earum.
                        Iusto eligendi excepturi quaerat reiciendis earum,
                        deleniti laboriosam fugiat facilis pariatur.</p>
                </div>
            </div>
            <div className='max-w-screen-2xl mx-auto px-4'>

                <Slider {...settings}>
                    {book.map((item) => (
                        <Cards item={item} key={item._id} />
                    ))}
                </Slider>
            </div>
        </>

    )
}

export default FreeBook

