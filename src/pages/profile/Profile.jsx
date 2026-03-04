import React from 'react'
import './Profile.scss'

import FacebookTwoToneIcon from '@mui/icons-material/FacebookTwoTone';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import PinterestIcon from '@mui/icons-material/Pinterest';
import TwitterIcon from '@mui/icons-material/Twitter';
import PlaceIcon from '@mui/icons-material/Place';
import LanguageIcon from '@mui/icons-material/Language';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import MoreVertIcon from '@mui/icons-material/MoreVert';

import Posts from '../../components/posts/Posts';

const Profile = () => {
  return (
    <div className='profile'>

      <div className='images'>
        <img
          src='https://tse3.mm.bing.net/th/id/OIP.-1zyzIMDHKcU_-sXth6ZiQHaFP?pid=Api&P=0&h=180'
          alt=''
          className='cover'
        />
        <img
          src='https://tse3.mm.bing.net/th/id/OIP.9UkzgjjBYFYYas-YsMejvwHaEK?pid=Api&P=0&h=180'
          alt=''
          className='profilePic'
        />
      </div>

      <div className='profileContainer'>

        <div className='uInfo'>

          <div className='left'>
            <a href='http://facebook.com'><FacebookTwoToneIcon fontSize="large" /></a>
            <a href='http://instagram.com'><InstagramIcon /></a>
            <a href='http://twitter.com'><TwitterIcon /></a>
            <a href='http://linkedin.com'><LinkedInIcon /></a>
            <a href='http://pinterest.com'><PinterestIcon /></a>
          </div>

          <div className='center'>
            <span>Rishi</span>

            <div className='info'>
              <div className='item'>
                <PlaceIcon />
                <span>USA</span>
              </div>
              <div className='item'>
                <LanguageIcon />
                <span>Rishi.com</span>
              </div>
            </div>

            <button>Follow</button>
          </div>

          <div className='right'>
            <EmailOutlinedIcon />
            <MoreVertIcon />
          </div>

        </div>

        <Posts />

      </div>
    </div>
  )
}

export default Profile