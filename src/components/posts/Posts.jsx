import Post from '../post/Post'
import './posts.scss'

const Posts = () => {

  const posts = [
    {
      id: 1,
      name: 'Goku',
      userid: 1,
      profilePic: 'https://tse3.mm.bing.net/th/id/OIP.9UkzgjjBYFYYas-YsMejvwHaEK?pid=Api&P=0&h=180',
      desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, eaque.',
      img: 'https://tse3.mm.bing.net/th/id/OIP.9UkzgjjBYFYYas-YsMejvwHaEK?pid=Api&P=0&h=180'
    },
    {
      id: 2,
      name: 'Vegeta',
      userid: 2,
      profilePic: 'https://wallpapercave.com/wp/wp4404257.jpg',
      desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, eaque.',
      img: 'https://tse3.mm.bing.net/th/id/OIP.Oiz8ifTzzgyDClLdU-7K-gHaJk?pid=Api&P=0&h=180'
    },
  ];

  return (
    <div className='posts'>
      {posts.map((post) => (
        <Post post={post} key={post.id} />
      ))}
    </div>
  )
}

export default Posts