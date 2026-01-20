import aboutImage from '../assets/aboutImage.avif'
import { AiOutlineSafety } from "react-icons/ai";
import { MdLayers } from "react-icons/md";
import { GiFeather } from "react-icons/gi";
import { BiPurchaseTagAlt } from "react-icons/bi";
import fabricImg from '../assets/fabric.avif'
import { NavLink } from 'react-router-dom';






function AboutComponent() {
    return (
        <div>

            <div className="flex flex-col h-52 gap-5 justify-center items-center ">
                <h1 className=" text-2xl md:text-4xl shadow-lg p-2 lobster-regular " >About Fabel </h1>
                <p className="text-md md:text-2xl">
                    Crafted for Comfort. Designed for Confidence.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 justify-around p-8">
                <div>
                    <p>FABEL was born with a simple idea — clothing should feel as good as it looks.
                        We were tired of fast fashion that sacrifices comfort, quality, and longevity.
                        So we set out to create a brand that focuses on timeless design, premium fabrics,
                        and everyday wearability and electronics.
                        Every FABEL piece is thoughtfully designed to fit your lifestyle —
                        whether you're at work, out with friends, or just being yourself.
                    </p></div>
                <div className='grid md:justify-end justify-center'>
                    <img src={aboutImage} alt="image" className='w-50 h-50  ' />
                </div>
            </div>

            <div className=' p-4 md:p-8 grid grid-cols-2 gap-10 justify-center w-full md:grid-cols-4'>
                <div className='grid place-items-center '>
              <AiOutlineSafety className='text-2xl md:text-3xl'/>
              <h3 >Premium Fabrics</h3>
                </div>
                <div className='grid place-items-center justify-center'>
              <MdLayers className='text-3xl'/>
              <h3>Minimal Design</h3>
                </div>
                <div className='grid place-items-center justify-center'>
              <GiFeather className='text-3xl'/>
              <h3>Everyday Comfort</h3>
                </div>
                 <div className='grid place-items-center justify-center'>
              <BiPurchaseTagAlt className='text-3xl'/>
              <h3>Honest Pricing</h3>
                </div>  
               
            </div>

            <div className='p-4 md:p-8 grid  gap-4 grid-cols-1 md:grid-cols-2   '>
                <div className='grid place-items-center md:place-items-baseline'><img src={fabricImg} alt="fabric img" className='w-70 h-50'/></div>
                <div className='md:place-items-center grid'><p>Our Mission
To create clothing that fits your lifestyle, not just your body.
Our Vision
To build a brand that values quality, sustainability,
and long-term trust over short-term trends.
</p></div>
            </div>


            <div className='flex flex-col p-4 md:p-8 gap-4 items-center'>
                
<h1 className='md:text-4xl text-2xl p-2 shadow-lg rounded-lg lobster-regular '>Explore the FABEL Collection</h1>
 <NavLink to='/shop' className=' bg-red-500 md:px-7 md:py-2 py-1 px-5 hover:bg-gray-400 transition-colors duration-500 cursor-pointer  rounded-3xl text-white font-bold'>Shop Now</NavLink>
            </div>
        </div>
    )
}

export default AboutComponent