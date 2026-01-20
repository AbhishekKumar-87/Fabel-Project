import { GiClothes } from "react-icons/gi";
import { PiTShirtBold } from "react-icons/pi";
import { PiPants } from "react-icons/pi";
import { FaMobileAlt } from "react-icons/fa";
import { MdLaptopWindows } from "react-icons/md";
import { FiHeadphones } from "react-icons/fi";
import { TiThSmallOutline } from "react-icons/ti";



const allcatagory = [
    {
        id:7,
        name:'All',
        icon:<TiThSmallOutline className="text-green-500 "/>
    },
    {
        id:1,
        name:'clothes',
        icon:<GiClothes className="text-green-500 text-xl md:text-2xl"/>
    },
    {
        id:2,
        name:'shirt',
        icon:<PiTShirtBold className="text-green-500 text-xl md:text-2xl"/>
    },
    {
        id:3,
        name:'jeans',
        icon:<PiPants className="text-green-500 text-xl md:text-2xl"/>
    },
    {
        id:4,
        name:'mobile',
        icon:<FaMobileAlt className="text-green-500 text-xl md:text-2xl"/>
    },
    {
        id:5,
        name:'laptop',
        icon:<MdLaptopWindows className="text-green-500 text-xl md:text-2xl"/>
    },
    {
        id:6,
        name:'headphone',
        icon:<FiHeadphones className="text-green-500 text-xl md:text-2xl"/>
    },
]

export default allcatagory