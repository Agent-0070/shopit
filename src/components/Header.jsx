import React, { useContext, useState, useEffect } from 'react';
//import sidebar context
import { SidebarContext } from '../contexts/SidebarContext';
//import cart context
import { CartContext } from '../contexts/CartContext';
//import icons
import { BsBag } from 'react-icons/bs';
//import Link
import { Link } from 'react-router-dom'
//import Logo
import Logo from '../vid/logo.svg'


const Header = () => {
  //header state
  const [isActive, setIsActive] = useState(false);
     const { isOpen, setIsOpen } = useContext(SidebarContext);
     const { itemAmount } = useContext(CartContext);
     //event listener
     useEffect(() =>{
      window.addEventListener('scroll', () =>{
        window.scrollY > 60 ? setIsActive(true) : setIsActive 
        (false);
      });
     });
  return (
  <header className={`${isActive ? 'bg-blue-500 py-4 shadow-md' : 
  'bg-none py-6'} fixed w-full z-10 transition-all`}>
    <div className='container mx-auto flex justify-between 
    items-center h-full md:px-0 px-6'>
         {/* logo */}
        <Link to={'/'}>
         <div>
          <img className='w-[40px]' src={Logo} alt='' />
         </div>
       </Link> 
    {/* cart */}
    <div onClick={() =>  setIsOpen(!isOpen)} 
              className='curser-pointer flex relative'>
       <BsBag className='text-2xl' />
       <div className='bg-red-500 absolute -right-2 -bottom-2 text-[12px] w-[18px] h-[18px] text-white
       rounded-full flex justify-center items-center'>{itemAmount}</div>

    </div>
    
    </div>
  </header>

);
};

export default Header;
