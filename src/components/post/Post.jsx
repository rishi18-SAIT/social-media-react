import React, { useState } from 'react'
import { Link } from "react-router-dom";

import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import FavoriteOutlinedIcon from '@mui/icons-material/FavoriteOutlined';
import TextsmsOutlinedIcon from '@mui/icons-material/TextsmsOutlined';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

import Comments from '../comments/Comments';
import './post.scss';
const Post = () => {

  const [commentOpen, setCommentOpen] = useState(false);
  const [liked, setLiked] = useState(false);

  // Temporary Post Data
  const post = {
    id: 1,
    name: "Goku",
    userid: 1,
    profilePic: "https://tse3.mm.bing.net/th/id/OIP.9UkzgjjBYFYYas-YsMejvwHaEK?pid=Api&P=0&h=180",
    desc: "This is my new transformation 🔥",
    img: "https://wallpapercave.com/wp/wp4404257.jpg"
  }

  return (
    <div className='post'>
      <div className='container'>

        {/* USER */}
        <div className='user'>
          <div className='userInfo'>
            <img src={post.profilePic} alt='' />
            <div className='details'>
              <Link
                to={`/profile/${post.userid}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <span className='name'>{post.name}</span>
              </Link>
              <span className='date'>1 min ago</span>
            </div>
          </div>
          <MoreHorizIcon />
        </div>

        {/* CONTENT */}
        <div className='content'>
          <p>{post.desc}</p>
          <img src={post.img} alt='' />
        </div>

        {/* ACTIONS */}
        <div className='info'>

          <div className='item' onClick={() => setLiked(!liked)}>
            {liked ? <FavoriteOutlinedIcon /> : <FavoriteBorderOutlinedIcon />}
            12 Likes
          </div>

          <div
            className='item'
            onClick={() => setCommentOpen(!commentOpen)}
          >
            <TextsmsOutlinedIcon />
            12 Comments
          </div>

          <div className='item'>
            <ShareOutlinedIcon />
            Share
          </div>

        </div>

        {commentOpen && <Comments />}

      </div>
    </div>
  );
};

export default Post;