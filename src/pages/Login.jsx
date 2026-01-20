import { signInWithEmailAndPassword } from 'firebase/auth';
import login1 from '../newAsset/shopcart/login1.jpg'
import { FaRegUser } from "react-icons/fa";
import { TbLockPassword } from "react-icons/tb";
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../firebase/firebase';
import { useEffect, useState } from 'react';
import {useSelector,useDispatch} from 'react-redux'
import { addUserlog } from '../features/filterSlice';


function Login() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()
    const  dispatch = useDispatch()

    const user = useSelector((state) => state.authhh.user)
    const userlog2 = useSelector((state) => state.filter.userlog)
    useEffect(() => {
        if(user && userlog2 ){
            navigate('/shop',{replace:true})
        }
    },[user,userlog2])

    const handelLogin = async (e) => {
        e.preventDefault()
        try {
            await signInWithEmailAndPassword(auth, username, password)
           dispatch(addUserlog(true))
            navigate('/shop')
            // setPassword('')
            // setUsername('')
        } catch (error) {
            alert('Error : ', error)
            console.log(error)
        }
    }
     
    return (
        <div className="flex justify-center items-center h-screen">
            <div className="bg-white rounded-2xl w-[70%] grid grid-cols-1 md:grid-cols-2 gap-2 place-items-center p-4 ">
                <form onSubmit={handelLogin} >
                    <div className="h-95 flex flex-col gap-10 ">

                        <div className='flex justify-center text-3xl pt-4'><h1>LOGIN</h1></div>
                        <div className='flex flex-col gap-5 '>
                            <div className='flex items-center p-2 rounded-2xl bg-[#51d6b770]'>
                                <FaRegUser />
                                <input required
                                    onChange={(e) => setUsername(e.target.value)}
                                    value={username}
                                    type="email" placeholder="Username" className='outline-none  px-3 bg-transparent' />
                            </div>

                            <div className='flex items-center p-2 rounded-2xl bg-[#51d6b770]'>
                                <TbLockPassword />
                                <input required
                                    onChange={(e) => setPassword(e.target.value)}
                                    value={password}
                                    type="password" placeholder="Password" className='outline-none px-3' />
                            </div>
                        </div>
                        <div className='flex items-center flex-col w-full gap-1'>
                            <button type='submit' className='bg-[#00ffc3] px-4 py-2 cursor-pointer
                    font-bold text-gray-800 rounded-2xl'>Login Now</button>
                            <div className='text-xs'><p>Don't have an Account? <Link to='/signup' className=' font-bold text-blue-500'>Signup</Link></p></div>
                        </div>
                    </div>

                </form>
                <div>
                    <img src={login1} alt="" className='w-full hidden md:block h-95 rounded-2xl object-fill' />
                </div>

            </div>

        </div>
    )
}

export default Login