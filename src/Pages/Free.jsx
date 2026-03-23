import { useState } from 'react'
import NavBar from '../Components/NavBar'
import Footer from '../Components/Footer'
import MobileMenu from '../Components/MobileMenu'
import { Outlet } from 'react-router-dom'

export default function Free() {
  let [mobileMenuShow, setMobileMenuShow] = useState(false)



  return (
    <>
      <NavBar mobileMenuShow={mobileMenuShow} setMobileMenuShow={setMobileMenuShow}/>
      <MobileMenu mobileMenuShow={mobileMenuShow} setMobileMenuShow={setMobileMenuShow} />
      <Outlet />
      {/* {children} */}
      <Footer />
    </>
  )
}

