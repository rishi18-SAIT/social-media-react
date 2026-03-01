import React from 'react'
import './login.scss'
import { Link } from 'react-router-dom';
const login = () => {
  return (
    < div className ='login'>
        <div className ='card'>
            <div className ='left'>
                <h1>Social media</h1>
    <p>Hey this is social media app with react js and mysql and many more features!</p>
    <span>Don't you have an account?</span>
    <Link to ='/register'>
    <button>Sign Up </button>
    </Link>
    </div>
    <div className ='right'>
        <h1>Login here</h1>
        <form>
            <input type='text' placeholder='Username' />
            <input type='password' placeholder='Password' />
            <button>Login</button>
        </form>
        </div>
    </div>
    </div>
  )
}

export default login
