import { useRef, useState } from "react"
import { NavLink } from "react-router-dom"

function Contact() {

    const inputRef = useRef(null)
    const input = useRef(null)
    // console.log(inputRef.current.value)

    const copy = () => {
        if (inputRef.current) {
            inputRef.current.select()
            document.execCommand('copy')
        }
    }
    const copy2 = () => {
        input.current.select()
        document.execCommand('copy')
    }
    return (
        <div className="flex justify-center h-screen flex-col">

            <div className="flex flex-col h-52 gap-5 justify-center items-center ">
                <h1 className=" text-2xl md:text-4xl shadow-lg p-2 lobster-regular " >Contact us</h1>
                <p className="text-md md:text-2xl">We’d love to hear from you.
                </p>
            </div>

            <div className="grid grid-cols-1 md:text-md md:pt-8 gap-10 md:gap-5 place-items-center md:grid-cols-2 p-8">
                <div>
                    <p className="font-bold">Get in Touch</p>
                    <p>Have a question about our products,orders,</p>
                    <p> or anything else? Our team is here to help.</p>
                    <p>And If you like the website then contact me</p>
                </div>

                <div className="flex flex-col gap-2">

                    <div className="flex gap-2">
                        <label>Email : </label>
                        <div className="bg-white rounded-lg ">
                            <input type="text" value={'abhishekrao93491@gmail.com'}
                                readOnly={true}
                                ref={inputRef}
                                className="outline-none px-2  w-50 md:w-52 lg:w-60" />
                            <button className="bg-blue-600 px-4 py-1 cursor-pointer hover:bg-blue-400 text-white rounded-r-lg" onClick={copy}>copy</button>
                        </div>
                    </div>

                    <div className="flex gap-8">
                        <label>Ph : </label>
                        <div className="bg-white rounded-lg ">
                            <input type="text" value={'8777087335'}
                                readOnly={true}
                                className="outline-none px-2 w-35"
                                ref={input} />
                            <button className="bg-blue-600 px-4 py-1 cursor-pointer text-white hover:bg-blue-400 rounded-r-lg " onClick={copy2}>copy</button>
                        </div>
                    </div>

                </div>

            </div>


            <div className="w-full flex justify-center flex-col items-center h-55 gap-10">
                <div>
                <p>Looking for something special?</p>
                <p>Explore our collection.</p>
                </div>
                

                <NavLink to='/shop' className=' bg-red-500 md:px-7 md:py-2 font-normal py-1 px-5 hover:bg-gray-400 transition-colors duration-500 cursor-pointer  rounded-3xl text-white font-bold'>Shop Now</NavLink>
            </div>

        </div>


    )
}

export default Contact