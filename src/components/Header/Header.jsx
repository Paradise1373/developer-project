// import { useState } from 'react'
import { Link } from 'react-router-dom'

import './header.css'

function Header() {
  // const [mobileMenu, setMobileMenu] = useState(false)

    const navbar = document.querySelector('header nav')

    function toggleMenu() {
      // mobileMenu ? setMobileMenu('') : setMobileMenu('nav.active')
      // menuIcon.classList.toggle(<i class='bx bx-x'></i>)
      navbar.classList.toggle('active')
    }

  return (
    <header className='header'>
      <Link to='/contact' className='logo'>
        Lucius.
      </Link>
      <button
        style={{ background: 'transparent', color: 'white' }}
        onClick={toggleMenu}
      >
        <i class='bx bx-menu' id='menu-icon'></i>
      </button>
      <nav>
        <Link to='/'>Home</Link>
        <Link to='/services'>Services</Link>
        <Link to='/resume'>Resume</Link>
        <Link to='/portfolio'>Portfolio</Link>
        <Link to='/contact'>Contact</Link>
      </nav>
    </header>
  )
}

export default Header
