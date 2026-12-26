
import React from 'react';
import { Link } from 'react-router-dom';
import './Login12.css';

function Login() {
    return (
        <div className="form">
            <fieldset>
                <legend className='log'>Log in</legend> <br />
                
                <label>Username or Email: <br />
                    <input className='user' type="text" placeholder='username' />
                </label> <br /><br />
                
                <label>Password: <br />
                    <input className='inpass' type="password" placeholder='password' />
                </label>

                <div className="check2">
                    <input className='check3' type="checkbox" />
                    <p className='keep'>Keep me logged in</p>
                </div>

                <button className='logbtn'>Log in</button> <br />

                <a className='forgot' href="#">Forgot password?</a> <br /><br />

                <p>SIGN UP: <Link to="/signup">Sign up</Link></p>
            </fieldset>
        </div>
    );
}

export default Login;



