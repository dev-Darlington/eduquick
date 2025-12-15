import { useEffect, useState, useRef } from 'react'
// import logo from '../assets/logo.png'
import logo from '../assets/logo1.png'
import menu_icon from '../assets/menu-icon.png'
import { Link, } from 'react-scroll'

const Navbar = () => {
  const [sticky, setSticky] = useState(false);
  const [navMenu, setNavMenu] = useState('hide');
  const menu = useRef();

  useEffect(()=>{
    window.addEventListener('scroll', ()=>{
      window.scrollY > 50 ? setSticky(true) : setSticky(false)
    })
  },[])

  const handleNavMenu = () => {
    if(navMenu === 'hide'){
      setNavMenu('show')
      menu.current.style.right = 0;
    } else {
      setNavMenu('hide')
      menu.current.style.right = '-200px';
    }
  }

  return (
    <nav id='navbar' className={`w-full flex items-center justify-between py-2 px-[2%] ${sticky && 'bg-blue-800'} text-white fixed top-0 left-0 z-10`}>
        <img src={logo} alt="" className='w-[120px] ml-4'/>
        <ul ref={ menu } className='flex justify-between text-[1rem] mr-10 gap-10 transition-all duration-600'>
            <li><Link to='Hero' smooth={true} className='cursor-pointer'>Home</Link></li>
            <li><Link to='Programs' smooth={true} offset={-50} className='cursor-pointer'>Program</Link></li>
            <li><Link to='About' smooth={true} offset={-100} className='cursor-pointer'>About Us</Link></li>
            <li><Link to='Campus' smooth={true} offset={-100} className='cursor-pointer'>Campus</Link></li>
            <li><Link to='Testimonials' smooth={true} offset={-100} className='cursor-pointer'>Testimonials</Link></li>
            <li><Link to='Contact' smooth={true} offset={-100} className='bg-white px-3 py-1 text-gray-800 rounded-full text-nowrap cursor-pointer'>Contact Us</Link></li>
        </ul>
        <img onClick={handleNavMenu} className='menu_icon md:hidden w-7 lg:hidden cursor-pointer' src={menu_icon} alt="" />
    </nav>
  )
}
export default Navbar