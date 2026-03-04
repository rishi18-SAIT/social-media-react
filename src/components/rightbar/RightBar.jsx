import React from 'react'
import './rightbar.scss'

const RightBar = () => {

  const onlineUsers = [
    {
      id: 1,
      name: "John Doe",
      profilePic: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      id: 2,
      name: "Emma Watson",
      profilePic: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      id: 3,
      name: "Chris Evans",
      profilePic: "https://randomuser.me/api/portraits/men/46.jpg"
    }
  ]

  return (
    <div className="rightbar">
      <div className="container">

        {/* Suggestions */}
        <div className="item">
          <span>Suggestions For You</span>

          <div className="user">
            <div className="userInfo">
              <img src="https://randomuser.me/api/portraits/women/65.jpg" alt="" />
              <span>Jane Cooper</span>
            </div>
            <div className="buttons">
              <button>Follow</button>
              <button>Dismiss</button>
            </div>
          </div>

          <div className="user">
            <div className="userInfo">
              <img src="https://randomuser.me/api/portraits/men/75.jpg" alt="" />
              <span>Michael Scott</span>
            </div>
            <div className="buttons">
              <button>Follow</button>
              <button>Dismiss</button>
            </div>
          </div>
        </div>

        {/* Latest Activities */}
        <div className="item">
          <span>Latest Activities</span>

          <div className="user">
            <div className="userInfo">
              <img src="https://randomuser.me/api/portraits/women/22.jpg" alt="" />
              <p><span>Amanda</span> changed profile picture</p>
            </div>
            <span>1 min ago</span>
          </div>

          <div className="user">
            <div className="userInfo">
              <img src="https://randomuser.me/api/portraits/men/33.jpg" alt="" />
              <p><span>David</span> liked your post</p>
            </div>
            <span>5 min ago</span>
          </div>
        </div>

        {/* Online Friends */}
        <div className="item">
          <span>Online Friends</span>

          {onlineUsers.map(user => (
            <div className="user" key={user.id}>
              <div className="userInfo">
                <div className="online" />
                <img src={user.profilePic} alt="" />
                <span>{user.name}</span>
              </div>
            </div>
          ))}

        </div>

      </div>
    </div>
  )
}

export default RightBar;