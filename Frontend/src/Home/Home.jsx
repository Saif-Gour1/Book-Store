import React from 'react'
import Navbar from '../Components/Navbar'
import Banner from '../Components/Banner'
import FreeBook from '../Components/FreeBook'
import Cards from '../Components/Cards'
import Footer from '../Components/Footer'

function Home() {
    return (
        <div>
            <Navbar />
            <Banner />
            <FreeBook />
            <Cards />
            <Footer />
        </div>
    )
}

export default Home
