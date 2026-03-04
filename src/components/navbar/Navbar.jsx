import React from 'react'
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import GridViewOutlinedIcon from '@mui/icons-material/GridViewOutlined';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import './navbar.scss'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className='navbar'>
      
      <div className='left'>
        <Link to="/" style={{ textDecoration: "none" }}>
          <span>Social Media</span>
        </Link>

        <HomeOutlinedIcon />
        <DarkModeOutlinedIcon />
        <GridViewOutlinedIcon />

        <div className='search'>
          <SearchOutlinedIcon />
          <input type='text' placeholder='Search here' />
        </div>
      </div>

      <div className='right'>
        <PersonOutlineOutlinedIcon />
        <EmailOutlinedIcon />
        <NotificationsOutlinedIcon />

        <div className='user'>
          <img 
            src="https://static.vecteezy.com/system/resources/previews/000/439/863/original/vector-users-icon.jpg" 
            alt="user" 
          />
          <span>User</span>
        </div>
      </div>

    </div>
  )
}

export default Navbar;