import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { NavLink } from "react-router-dom";




function Footer(){
    return(
        <footer className="pt-8">
              <div className="w-full flex flex-wrap p-4 bg-gray-800">
                 <div className="flex w-full flex-wrap justify-evenly">
                <div className="p-6 flex flex-col gap-4 text-gray-500">
            <h3 className="text-xs md:text-2xl lobster-regular">FABEL</h3>
            <p className="text-white text-xs md:text-md">
Premium clothing Electronics <br /> crafted for comfort & confidence.</p> 
                </div>

                <div className="p-6 flex flex-col gap-4">
            <h3 className="text-xs md:text-xl text-gray-500">Quick Links</h3>
                <div className="text-white text-xs md:text-md">
                <p><NavLink to='/' className={({isActive}) => isActive ? 'text-green-500':''}>Home</NavLink></p>
                <p><NavLink to='/shop' className={({isActive}) => isActive ? 'text-green-500':''}>Shop</NavLink></p>
                <p>New Arrivals</p>
                <p>Best Sellers</p>
                <p><NavLink to='/about' className={({isActive}) => isActive ? 'text-green-500':''}>About us</NavLink></p>
                <p><NavLink to='/contact' className={({isActive}) => isActive ? 'text-green-500':''}>Contact</NavLink></p>
                </div>
                </div>

               <div className="p-6 flex flex-col gap-4">
           <h3 className=" text-gray-500 text-xs md:text-xl">Customer support</h3>
           <div className="text-white text-xs md:text-md">
            <p> Help Center</p>
            <p> Shipping & Delivery</p>
            <p> Returns & Refunds</p>
            <p> Track Order</p>
           </div>
           </div>

          <div className="p-6  flex flex-col gap-4">
             <h3 className=" text-xs md:text-xl text-gray-500">Legal and Policy</h3>
           <div className="text-white text-xs md:text-md ">
            <p>   Privacy Policy</p>
            <p> Terms & Conditions</p>
            <p> Return Policy</p>
            <p> Shipping Policyrack Order</p>
           </div>
          </div>

          <div className="p-6 flex flex-col gap-4">
              <h3 className="text-xs md:text-md  text-gray-500">Contact us</h3>
            <div className="text-white text-xs md:text-md ">
        <p> India</p>
        <p>Email : abhishekrao93491@gmail.com</p>
        <p>Ph :    8777087335</p>
            </div>
        </div>

        <div className="flex gap-3 text-xl md:text-3xl p-4">
            <div className="flex p-8 gap-2 md:gap-10">
             <FaInstagram className="text-purple-600 cursor-pointer"/>  
          <FaYoutube className="text-red-500 cursor-pointer"/>
          <FaSquareXTwitter className="text-white cursor-pointer"/>
          <FaFacebook className="text-blue-700 cursor-pointer"/>
            </div>
          
        </div>

        </div>
         {/* <div className="flex gap-10 md:gap-40">
        
        </div> */}


        </div>

        </footer>
      
    )
}

export default Footer