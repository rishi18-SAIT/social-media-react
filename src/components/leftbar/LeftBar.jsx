import React from 'react'
import './leftbar.scss'

const LeftBar = () => {
  return (
    <div className='leftbar'>
      <div className='container'>

        <div className='menu'>
          <div className='user'>
            <img 
              src="https://tse1.mm.bing.net/th/id/OIP.mLEDG5Bw0WEKZf4sfSUfRgHaHa?pid=Api&P=0&w=300&h=300"
              alt="user"
            />
            <span>User</span>
          </div>

          <div className="item">
            <img src="https://cdn-icons-png.flaticon.com/512/8131/8131340.png" alt="" />
            <span>Friends</span>
          </div>

          <div className="item">
            <img src="https://tse3.mm.bing.net/th/id/OIP.QsVZAFIcZ9Wom2LoI3-AlwHaFN?pid=Api&P=0&h=180" alt="" />
            <span>Groups</span>
          </div>

          <div className="item">
            <img src="https://tse1.mm.bing.net/th/id/OIP.jKXCYmwTpFNJvgm-79jDswHaHa?pid=Api&P=0&h=180" alt="" />
            <span>Marketplace</span>
          </div>

          <div className="item">
            <img src="https://static.vecteezy.com/system/resources/previews/000/357/510/original/watch-vector-icon.jpg" alt="" />
            <span>Watch</span>
          </div>

          <div className="item">
            <img src="https://cdn.vectorstock.com/i/1000v/70/34/refresh-head-memory-icon-vector-11197034.jpg" alt="" />
            <span>Memories</span>
          </div>
        </div>

        <hr />

        <div className='menu'>
          <span>Your shortcuts</span>

          <div className='item'>
            <img src="https://cdn-icons-png.freepik.com/512/2558/2558944.png" alt="" />
            <span>Events</span>
          </div>

          <div className='item'>
            <img src="https://static.vecteezy.com/system/resources/previews/042/158/696/non_2x/xbox-logo-icon-free-vector.jpg" alt="" />
            <span>Gaming</span>
          </div>

          <div className='item'>
            <img src="https://cdn-icons-png.flaticon.com/512/4084/4084350.png" alt="" />
            <span>Gallery</span>
          </div>

          <div className='item'>
            <img src="https://www.citypng.com/public/uploads/preview/video-cinema-clap-black-icon-png-image-116369418202xludnkued.png" alt="" />
            <span>Videos</span>
          </div>

          <div className='item'>
            <img src="https://purepng.com/public/uploads/large/purepng.com-messages-iconsymbolsiconsapple-iosiosios-8-iconsios-8-721522596080zgne4.png" alt="" />
            <span>Messages</span>
          </div>
          </div>
          <hr />
           <div className='menu'>
          <span>Others</span>
          <div className='item'>
            <img src="https://static.vecteezy.com/system/resources/previews/013/387/757/original/message-icon-isolated-on-a-white-background-message-symbol-for-web-and-mobile-apps-free-vector.jpg" alt="" />
            <span>Fundariser</span>
          </div>

          <div className='item'>
            <img src="https://tse2.mm.bing.net/th/id/OIP.w9atZGAoweibuOlChraVOQHaHa?pid=Api&P=0&h=180" alt="" />
            <span>Tutorials</span>
          </div>

          <div className='item'>
            <img src="https://cdn.iconscout.com/icon/premium/png-256-thumb/online-course-1482806-1255394.png" alt="" />
            <span>Courses</span>
          </div>

        </div>

      </div>
    </div>
  )
}

export default LeftBar;