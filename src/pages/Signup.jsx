import { createUserWithEmailAndPassword } from 'firebase/auth';
import signup from '../assets/signupImg.jpg'
import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { auth } from '../firebase/firebase';
import { useSelector } from 'react-redux';
import { updateProfile } from 'firebase/auth';



function Signup() {
const [name,setName] = useState('')
const [email,setEmail] = useState('')
const [password,setPassword] = useState('')
const navigate = useNavigate()

const handelSubmit = async(e) => {
    e.preventDefault()
    try {
      const userdata =  await createUserWithEmailAndPassword(auth,email,password) 
       navigate('/login')
       await updateProfile(userdata.user,{
        displayName:name
       })

    } catch (error) {
        alert('Error : ',error)
        console.log(error)
    }
     
}
  const user = useSelector((state) => state.authhh.user)
  const userlog2 = useSelector((state) => state.filter.userlog)
  
    useEffect(() => {
        if(user && userlog2){
            navigate('/login',{replace:true})
        }
    })



    return (
        <div className="flex justify-center items-center h-screen">
            <div className="bg-white rounded-2xl w-[70%] grid gird-cols-1 md:grid-cols-2 gap-2 place-items-center p-4 ">

                <div>
                    <img src={signup} alt="" className='w-full hidden md:block  h-95 rounded-2xl object-fill' />
                </div>
                <form onSubmit={handelSubmit}>
                <div className="h-95 flex justify-center items-center flex-col gap-10 ">
                
                    <div className='flex justify-center text-xl md:text-3xl pt-4'><h1>SIGNUP</h1></div>
                    <div className='flex flex-col gap-5 '>
                        <div className='flex items-center p-2 rounded-2xl w-auto md:w-full bg-[#f8a02c94]'>
                            <input required 
                           onChange={(e) => setName(e.target.value)}
                           value={name}
                            type="text" placeholder="Enter your name" className='outline-none px-3' />
                        </div>

                        <div className='flex items-center p-2 rounded-2xl bg-[#f8a02c94]'>
                            <input required
                             onChange={(e) => setEmail(e.target.value)}
                            value={email}
                            type="email" placeholder="Enter your email" className='outline-none px-3' />
                        </div>
                        <div className='flex items-center p-2 rounded-2xl bg-[#f8a02c94]'>
                            <input required 
                             onChange={(e) => setPassword(e.target.value)}
                            value={password}
                            type="password" placeholder="Enter your password" className='outline-none px-3' />
                        </div>
                    </div>
                    <div className='flex items-center flex-col md:w-full gap-1'>
                    <button  type='submit' className='bg-[#F89E2C] md:px-4 p-2 cursor-pointer
                    font-bold text-gray-700 rounded-2xl text-[11px] md:text-[14px]'>Create Account</button>
                        <div className='text-xs md:text-md'><p>Already have an Account? <Link to='/login' className=' font-bold text-blue-500'>Login</Link></p></div>
                    </div>
                </div>
                
                </form>
                
                
            </div>

        </div>
    )
}

export default Signup