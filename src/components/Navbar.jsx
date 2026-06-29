import { useState, useEffect } from 'react'
import { MdOutlineClose } from "react-icons/md";
import { IoIosMenu } from "react-icons/io";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { NavLink } from 'react-router-dom';

function Navbar({ theme, toggleTheme }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  }

  useEffect(() => {
    AOS.init();
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [{ route: '/', label: 'Home' }, { route: '/about', label: 'About' }, { route: '/projects', label: 'Projects' }, { route: '/skills', label: 'Skills' }, { route: '/contact', label: 'Contact' }]

  return (
    <nav data-aos="zoom-in-down" className={`fixed w-full top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm dark:bg-slate-900/95' : 'bg-transparent'}`}>
      <div className='px-6 py-4'>
        <div className='flex items-center justify-between'>
          <div className={`text-2xl font-bold transition-colors cursor-pointer hover:opacity-80 ${isScrolled ? 'text-gray-800 dark:text-white' : 'text-black dark:text-white'}`}>
            Portfolio
          </div>
<div className="flex justify-between items-center gap-5 lg:gap-10 2xl:gap-20" >
          <div className='hidden md:flex items-center space-x-8'>
            {
              navItems.map((item, index) => (
                <NavLink key={index} to={item.route} className={`transition-colors font-semibold ${isScrolled ? 'text-gray-500 hover:text-black dark:text-slate-300 dark:hover:text-white hover:underline' : 'text-gray-500 hover:text-black dark:text-slate-300 dark:hover:text-white hover:underline transition hover:decoration-blue-600 hover:decoration-2'}`} >{item.label}</NavLink>
              ))
            }
          </div>

          <div className='flex items-center gap-2'>
            <button
              onClick={toggleTheme}
              aria-label='Toggle theme'
              className={`rounded-full text-xl xl:text-2xl 2xl:text-3xl p-2 cursor-pointer transition-colors ${isScrolled ? 'text-gray-600 hover:text-black dark:text-slate-300 dark:hover:text-white' : 'text-gray-700 hover:text-black dark:text-slate-200 dark:hover:text-white'}`}
            >
              {theme === 'dark' ? <span title='Switch to Light Mode' >🌙</span>:<span title='Switch to dark Mode'>☀️</span>  }
            </button>
            <button onClick={toggleMobileMenu} className={`md:hidden p-2 transition-colors cursor-pointer ${isScrolled ? 'text-gray-600 hover:text-black dark:text-slate-300 dark:hover:text-white' : 'text-gray-700 hover:text-black dark:text-slate-200 dark:hover:text-white'}`}>
              {isMobileMenuOpen ? <MdOutlineClose title='Close' className='w-8 h-8 p-1 hover:bg-gray-100 hover:rounded-lg dark:hover:bg-slate-800' /> : <IoIosMenu title='Menu' className='w-8 h-8 p-1 hover:bg-gray-100 hover:rounded-lg dark:hover:bg-slate-800' />}
            </button>
          </div>
          </div>
        </div>

        <div className={`md:hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-64 opacity-100 mt-4' : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <div className='bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-700 rounded-lg shadow-lg p-3 space-y-3'>
            {
              navItems.map((item, index) => {
                return <NavLink key={index} to={item.route} onClick={closeMobileMenu} className='block text-gray-600 dark:text-slate-300 hover:text-black dark:hover:text-white transition-colors py-1 px-1 hover:bg-gray-100 dark:hover:bg-slate-800 hover:rounded-lg hover:m-1 hover:p-2'>{item.label}</NavLink>
              })
            }
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar;
