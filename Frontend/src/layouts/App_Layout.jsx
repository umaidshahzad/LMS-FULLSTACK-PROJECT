import { Outlet } from "react-router"
import { Header } from "../pages/Header"
import { Footer } from "../pages/Footer"

export const App_Layout=()=>{
    return(
        <>
        <Header/>
        <Outlet/>
        <Footer/>
        
        </>
    )
}