import React from 'react'
import './stories.scss'

const Stories = () => {

  const stories = [
    {
      id: 1,
      name: 'Goku',
      img: 'https://tse3.mm.bing.net/th/id/OIP.9UkzgjjBYFYYas-YsMejvwHaEK?pid=Api&P=0&h=180'
    },
    {
      id: 2,
      name: 'Vegeta',
      img: 'https://wallpapercave.com/wp/wp4404257.jpg'
    },
    {
      id: 3,
      name: 'Gohan',
      img: 'https://tse3.mm.bing.net/th/id/OIP.Oiz8ifTzzgyDClLdU-7K-gHaJk?pid=Api&P=0&h=180'
    },
    {
      id: 4,
      name: 'Lord Beerus',
      img: 'https://tse1.mm.bing.net/th/id/OIP.3a1YSkh4sDnZtTM1jtubrgHaEK?pid=Api&P=0&h=180'
    },
    {
      id: 5,
      name: 'Frieza',
      img: 'https://static1.cbrimages.com/wordpress/wp-content/uploads/2018/03/Dragon-Ball-Z-Frieza.jpg'
    },
  ];

  return (
    <div className='stories'>
      {stories.map((story) => (
        <div className="story" key={story.id}>
          <img src={story.img} alt={story.name} />
          <span>{story.name}</span>
        </div>
      ))}
    </div>
  )
}

export default Stories