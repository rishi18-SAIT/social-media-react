import React from 'react'
import './register.scss'
import { Link } from 'react-router-dom';
const register = () => {
  return (
    < div className ='register'>
        <div className ='card'>
            <div className ='left'>
                <h1>Join the Fam</h1>
    <p>You can signup here to join the family</p>
    <span>if you already have an account then click here</span>
    <Link to ='/login'>
    <button>Login</button>
    </Link>
    </div>
    <div className ='right'>
        <h1>Signup here</h1>
        <form>
            <input type='text' placeholder='Username' />
            <input type='password' placeholder='Password' />
            <input type='username' placeholder='Name' />
            <input type='email' placeholder='Email' />
            <button>Signup</button>
        </form>
        </div>
    </div>
    </div>
  )
}

export default register
