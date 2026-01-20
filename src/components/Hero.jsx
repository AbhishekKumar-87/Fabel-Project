import { NavLink } from 'react-router-dom'
import heroimage from '../assets/headphonered.avif'
function Hero(){
    return (
        <div className="p-1 md:p-4">
            <div className='relative flex'>
                <div className=' w-full'>
            <img src={heroimage} alt="hero image" className='w-full md:h-95 lg:h-150 h-50 mix-blend-normal' />
                </div>

                <div className='absolute top-8 left-8 md:top-20 md:left-10 lg:left-30 lg:top-40 lg:gap-5'>
                    <p className='text-xs md:text-md lg:text-xl font-bold'>Beat Solo</p>
                    <p className='text-md md:text-xl lg:text-4xl  font-bold space-x-1 mask-linear-to-transparent text-shadow-lg shadow-2xl'>Wired</p>
               <p className='text-xl md:text-2xl lg:text-6xl pt-1 md:pt-3 font-bold space-x-1 mask-r-from-0.5 text-shadow-lg shadow-2xl tracking-tight'>HEADPHONE</p> 

                </div>
                 <NavLink to={'/shop'}  className='absolute bottom-10 left-8 text-xs px-4 py-1 md:bottom-30 md:left-15 lg:bottom-45 lg:left-30 bg-red-500 hover:bg-gray-400 transition-colors duration-500 cursor-pointer  lg:px-4 lg:py-2 md:px-4 md:text-md md:py-2 rounded-3xl text-white font-bold'>Shop Now</NavLink>
                
            </div>
        </div>
    )
}

export default Hero