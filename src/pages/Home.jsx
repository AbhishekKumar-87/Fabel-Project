import Hero from "../components/Hero"
import PopularProduct from "../components/PopularProduct"
function Home(){
    return (
        <div className="w-full bg-white  ">
        <div><Hero/></div> 
        <div><PopularProduct/></div>

        </div>
    )
}

export default Home