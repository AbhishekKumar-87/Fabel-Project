import { IoSearch } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";
import { RiShoppingBag4Fill } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { addInput, addUserlog, addview, loginV } from "../features/filterSlice";
import { decrement, deleteProduct, increment, loadData } from "../features/addCartSlice";
import { userLogout } from "../features/Authslice";
import {signOut } from 'firebase/auth'
import { auth, db } from "../firebase/firebase";
import { deleteDoc, doc } from "firebase/firestore";
import { toast } from "react-toastify";


 
function Navbar(){
     const dispatch = useDispatch()
     const navigate =  useNavigate()
     const location = useLocation()
      const view = useSelector((state) => state.filter.view)
      const reduxCart = useSelector((state) => state.item.items)
      const reduxUser = useSelector((state) => state.authhh.user)
      let subtotal = reduxCart.reduce((acc,res) => acc+res.qty*res.price,0)
      let shipping = reduxCart.length >=1 ? 75:0
      let taxes = (subtotal*5)/100
      let total = subtotal + shipping + taxes

      const user = useSelector((state) => state.filter.userlog)
      const loginModal = () => {
         navigate('/login',{
          state:{background:location}
         })
      }

      const handelDelete = async(id) => {
         dispatch(deleteProduct(id))
         toast.warning('item removed')
         await deletefirebaseData(String(id))
      }

      const deletefirebaseData = async(id) =>{
        await deleteDoc(doc(db,'user',reduxUser.uid,'items',id))
      }

    const handleLogout = async() => {
      await signOut(auth)
      navigate('/login')
      dispatch(addUserlog(false))
      dispatch(loadData([]))
      localStorage.removeItem('user')
    }

    const handelQty = async(id) => {
      dispatch(decrement(id))
      //  await updateDoc(doc(db,'user',reduxUser.uid,'items',String(id)))
    }
    const handelincrement = async(id) => {
      dispatch(increment(id))
      // await updateDoc(doc(db,'user',reduxUser.uid,'items',String(id)))
    }
    return (
        <div className="w-full h-10 md:h-16 p-4 md:p-8 flex  md:justify-between justify-between md:items-center ">
             <div className="flex gap-8 md:gap-8 lg:gap-30 ">
                <NavLink to ={'/'}className="text-xl md:text-2xl lg:text-3xl lobster-regular">FABEL</NavLink>
                <div className=" justify-between flex items-center">
                    <ul className="flex gap-3 w-full text-xs md:text-lg  items-center md:gap-8 text-gray-500">
                        <NavLink 
                        to={'/'}
                        className={({isActive}) => isActive ? 'cursor-pointer text-black font-bold': '' }>Home</NavLink>
                        <NavLink 
                        to={'/shop'}
                        className={({isActive}) => isActive ? 'cursor-pointer text-black font-bold': '' }>Shop</NavLink>
                        <NavLink 
                        to={'/about'}
                        className={({isActive}) => isActive ? 'cursor-pointer text-black font-bold': '' }>About</NavLink>
                        <NavLink 
                        to={'/contact'}
                        className={({isActive}) => isActive ? 'cursor-pointer text-black font-bold': '' }>Contact</NavLink>
            
                    </ul>
                </div>
            </div>

            <div className="flex items-center md:gap-6 lg:gap-9 gap-3 ">
                
                <div className=" hidden md:block shadow-md  rounded-lg">
                   <form className="flex items-center py-1 px-3.5 gap-3 bg-white rounded-lg" onSubmit={(e) => e.preventDefault()}>
                    <IoSearch/>
                    <input type="text" placeholder="Search products..." className="responsive w-full outline-none "onChange={(e) => dispatch(addInput(e.target.value))}/>
                </form>
                </div>

                 <div>
                    {user ? <button className="text-gray-500 text-xs md:text-md lg:text-xl cursor-pointer hover:text-black"onClick={handleLogout}>Logout</button> :<button className="text-gray-500 text-xs md:text-md lg:text-xl cursor-pointer hover:text-black"onClick={loginModal}>Login</button>}
                </div>
                 <div className="flex relative cursor-pointer" onClick={() => dispatch(addview(!view))}>
                    <RiShoppingBag4Fill className="md:text-xl lg:text-2xl text-md "/>
                    <span className="absolute bottom-2 md:bottom-4 left-4 md:left-5 text-xs md:text-md ">{reduxCart?.length}</span>    
                 </div>
              
            </div>

            <div className={`bg-white fixed z-1 top-15 right-0 w-full md:w-full shadow-lg h-full p-5 flex flex-col gap-8 transition-all duration-500 ${view? 'translate-x-0':'translate-y-full'}`}> 
      <div className="flex w-full">
       <div className="text-xl md:text-2xl w-[30%] "><span>{reduxUser?.name ? 'Welcome':''} {reduxUser?.name?  reduxUser.name.toUpperCase():'Guest'}</span></div>
       <div className="text-xl md:text-4xl w-[40%] bg-white font-semibold flex justify-center "><span>SHOPPING CART</span></div>
      <div onClick={() => dispatch(addview(false))} 
      className="flex justify-end w-[30%] "><RxCross2 className="text-3xl cursor-pointer text-green-600 "/></div>
      </div>


     
      {reduxCart.length > 0 ? <div className="grid lg:grid-cols-4 md:grid-cols-2  gap-8 md:grid-rows-1 md:justify-between overflow-hidden">
        <div className="grid col-span-4 md:col-span-2  overflow-y-scroll">

        {reduxCart.map((item) => {
             return <div key={item.id} className="rounded-lg w-full p-2  flex md:justify-between ">
        <div className="bg-white shadow-xl md:h-49 rounded-lg w-full p-2  flex justify-between">
            <div className="flex flex-col gap-1.5 md:gap-4">
                <div>
             <h1 className="text-md md:text-2xl">{item.name?.toUpperCase()}</h1>
            <div><span className="bg-green-500 text-xs md:text-md">RS {item.price}/-</span></div>
                </div>
            
            <div className="text-[8px] md:text-[14px]">
                 <div className=""><span>BRAND | {item.brandName?.toUpperCase()}</span></div>
                 <div><span>COLOR | {item.color?.toUpperCase()}</span></div>
            </div>
            <div className="flex items-center  md:p-0 gap-4">
            <button className="text-2xl cursor-pointer"onClick={() => {item.qty >1? handelQty(item.id):handelDelete(item.id)}}>-</button>
            <div className="md:texl-xl "><span >{item.qty}</span></div>
            <button className="text-2xl cursor-pointer" onClick={() => handelincrement(item.id)}>+</button>
            </div>
            </div>
            <div>
                <img src={item?.img} className="w-25 md:w-40 h-30 md:h-45  rounded-lg" />
                </div>
        </div>
        </div>
        })}

         </div>

          <div className="mb-10 w-full grid  col-span-4 md:col-span-2 lg:justify-center md:w-full  row-span-2">
            <div className="border-2 h-64" >
             <div className="flex justify-center w-full  text-center"><h1 className="text-md: md:text-xl w-xs font-bold p-2">ORDER SUMMARY</h1></div><hr/>
    
               <div className="flex justify-between  p-1 md:p-2">
                <span className="font-bold">SUBTOTAL</span>
                <span>Rs {subtotal}/-</span>
               </div>

               <div className="flex justify-between  p-2">
                <span className="font-bold">SHIPPING</span>
                <span>{shipping}</span>
               </div>

               <div className="flex justify-between p-2">
                <span className="font-bold">Taxes</span>
                <span>{taxes}</span>
               </div><hr/>
               <div className="p-2 justify-between  flex">
                <span className="font-bold">TOTAL</span>
                <span className="bg-green-500">Rs {total}/-</span>
               </div><hr/>
               <div className="flex justify-center hover:bg-blue-400 items-center pt-2"onClick={() => toast.success('Order Placed')}>
                 <button className="w-full p-2 cursor-pointer ">CHECK OUT</button>
               </div>
              
               </div>
               
    
            
             </div>
    
      </div>:<div className="flex justify-center pt-25 text-2xl">Empty Cart...</div>}
        </div>
             

             
        </div>
    )
}

export default Navbar