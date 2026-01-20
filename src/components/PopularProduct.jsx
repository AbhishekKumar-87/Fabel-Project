import openmind from '../assets/openminded.png'
import vrheadshet from '../assets/vrheadshet.jpg'
import jbl from '../assets/jbl.jpg'
import tshirt from '../assets/tshirtbe.jpg'
import console from '../assets/console.avif'
import smartwatches from '../assets/smartwatches.avif'
import { NavLink } from 'react-router-dom'
function PopularProduct(){
    return (
        <div className="w-full p-1 md:px-4 ">
            <div className='w-full grid grid-cols-4 gap-2 grid-rows-4 md:grid-rows-2 h-165 md:h-100 lg:h-120'>

    <div className="relative col-span-2 md:col-span-1">
        <img src={console} alt="gaming" className="w-full h-full rounded-2xl  "/>
        <NavLink to={'/shop'} className="px-4 py-1.5 text-xs md:text-xl transition-colors duration-600  md:px-5 md:py-2 bg-[#009bd4] font-semibold cursor-pointer hover:bg-red-500 text-white absolute bottom-6 rounded-3xl lg:bottom-8 left-10 ">Purchase</NavLink>
    </div> 
     <div className="relative col-span-2 md:col-span-1">
        <img src={smartwatches} alt="gaming" className="w-full h-full  rounded-2xl  "/>
        <NavLink to={'/shop'}  className="px-4 py-1.5 text-xs md:text-xl md:px-5 transition-colors duration-600  md:py-2 bg-[#ffffff] cursor-pointer hover:bg-[#EBB8B5]  text-purple-500 font-semibold absolute bottom-6 lg:bottom-8 rounded-3xl left-10 ">Purchase</NavLink>
    </div>
    <div className="relative col-span-4 md:col-span-2">
        <img src={tshirt} alt="gaming" className="w-full h-full object-fill rounded-2xl  "/>
        <NavLink to={'/shop'}  className="px-4 py-1.5 text-xs md:text-xl md:px-5 md:py-2 bg-[#ffffff]  transition-colors duration-600  font-semibold cursor-pointer hover:bg-[#13d7b7]   text-black absolute bottom-6 lg:bottom-8 rounded-3xl left-10 ">Purchase</NavLink>

    </div>
    <div className=" relative col-span-2">
        <img src={openmind} alt="gaming" className="w-full h-full  rounded-2xl "/>
        <NavLink to={'/shop'}  className="px-4 py-1.5 text-xs md:text-xl md:px-5 md:py-2 bg-white transition-colors duration-600  font-semibold cursor-pointer hover:bg-[#0bbaf5]   text-gray-700 absolute bottom-8 rounded-3xl left-10 ">Purchase</NavLink>
    </div>
    <div className=" relative col-span-2 md:col-span-1 ">
        <img src={vrheadshet} alt="gaming" className="w-full h-full  rounded-2xl "/>
        <NavLink to={'/shop'}  className="px-4 py-1.5 text-xs md:text-xl md:px-5 md:py-2 bg-[#ffffff] transition-colors duration-600  text-blue-500 cursor-pointer hover:bg-[#ea1010] hover:text-white  font-semibold md:bottom-6 absolute bottom-8 rounded-3xl left-10 ">Purchase</NavLink>
    </div>
    <div className=" relative col-span-4 md:col-span-1">
        <img src={jbl} alt="gaming" className="w-full h-full  rounded-2xl  "/>
        <NavLink to={'/shop'} className="px-4 py-1.5 text-xs md:text-xl md:px-5 md:py-2 bg-[#ffffff] transition-colors duration-600  text-blue-700 cursor-pointer hover:bg-[#0909fc]  hover:text-white md:bottom-6 not-even:font-semibold absolute bottom-8 rounded-3xl left-10 ">Purchase</NavLink>
    </div>
            </div>
            </div>
       
    )
}

export default PopularProduct