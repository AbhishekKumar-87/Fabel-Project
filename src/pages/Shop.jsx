import allcatagory from "../components/shopcard/Catagory"
import { IoCartOutline } from "react-icons/io5";

import allImageInfo from '../components/shopcard/CardItem'
import { useEffect, useId, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addProduct, loadData } from "../features/addCartSlice";
import { collection, doc, onSnapshot, setDoc} from "firebase/firestore";
import { db } from "../firebase/firebase";
import { toast } from "react-toastify";

function Shop(){
  const [filterImg,setFilterImg] = useState(allImageInfo)
  const [id,setId] = useState(7)
  const input = useSelector((state) => state.filter.input)
  const reduxUser = useSelector((state) => state.authhh.user)
  const allitem = useSelector((state) => state.item.items)
  const dispatch = useDispatch()

  useEffect(() => {
  const searchEl = allImageInfo.filter((item) => item.name.toLowerCase().includes(input))
  setFilterImg(searchEl)
  },[input])


  useEffect(() => {
    if(!reduxUser|| !reduxUser.uid) return
    const dataRef = collection(db,'user',reduxUser.uid,'items')
    const subscribe = onSnapshot(dataRef,(snapshot) => {
        const data = snapshot.docs.map((doc) => ({id:doc.id,...doc.data()}))
        dispatch(loadData(data))
       
    })
    return () => subscribe()
  },[reduxUser])

//  useEffect(() => {
//  if(!user||!user.uid) return
//  return console.log(user)
//  },[])
 
   const filterCard = (name,id) => {
       setId(id)
    if(name =='All'){
       setFilterImg(allImageInfo)
    }else{
       const newitem =  allImageInfo.filter((item) => item.catagory == name)
       setFilterImg(newitem)
       console.log(newitem)
    }
    
   } 


   const addItem = async(id,item) =>{
    const duplicate = allitem.some((el) => el.id == id)
    if(!duplicate){
      toast.success('Item added')
        dispatch(addProduct(item))
       await addfirebase(item)
    }else{
      toast.info('Already in your cart')
    }
   }
   const addfirebase = async(item) => {
       console.log('jkk',reduxUser)
    await setDoc(doc(db,'user',reduxUser.uid,'items',String(item.id)),item)
   }
    return(
        <div>
            {/* catagory item */}
        <div className={`flex p-4 md:p-8 gap-2 md:gap-5 `} >
       {input.length <=0 ? allcatagory.map((item) => {
        return  <div key={item.id} className={`w-8 flex justify-center cursor-pointer items-center md:w-10 text-center h-8 md:h-10 shadow-md hover:bg-green-300 rounded-lg p-2 ${item.id === id ? 'bg-green-300':'bg-white'}`} onClick={() => filterCard(item.name,item.id)}>
        {item.icon}
       </div>
       }):null}
       </div>

           
           {/* card item */}
           
         <div className="flex flex-wrap justify-evenly md:justify-evenly gap-y-5 gap-x-0 ">
          {filterImg.length >0 ? filterImg.map((item) => {
            return <div key={item.id} className=" pl-0 p-3">
            <div className="p-2 w-37 flex flex-col h-full md:w-65 ml-8 bg-white shadow-lg rounded-lg ">
            <div className="w-full h-full"><img src={item.img} alt=""className="w-full h-full md:h-65 rounded-lg "/></div>
            <div className="pt-4"><span className="font-normal text-xs md:text-md text-gray-500">{item.brandName}</span></div>
            <div><span className="font-normal text-md md:text-lg text-gray-700">{item.name}</span></div>
            <div><span className=" text-md md:text-md bg-green-500">Rs {item.price}/-</span></div>
            <div 
             onClick={() => addItem(item.id,item)}
            className="flex w-full text-white rounded-lg mt-5 cursor-pointer hover:bg-blue-700 bg-blue-500 px-4 py-2 font-mono justify-center items-center gap-2 md:gap-5">
               
                <button 
                className="text-md md:block hidden cursor-pointer tracking-tighter md:text-lg">Add To Cart</button>
                <button 
                className="text-md md:hidden block cursor-pointer md:text-xl">Add items</button>
                <IoCartOutline className=" text-xl md:block hidden md:text-2xl"/> 
            </div>
            </div>
           </div>

          }):<div className="w-full h-95 text-3xl flex justify-center items-center"> No Product Found...</div>}

          </div>
         

         {/* cardview ////// section ///// */}

         
        </div>
    )
}
export default Shop