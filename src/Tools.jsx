import React from 'react'
import './Tools12.css'

function Tools() {
    return (
        <div>
          

            <div className="tools">
                <h1 className='tools1'> TOOLS & TIPS</h1>
            </div>

            <div className="tips">
                <p className='tips1'>Use this area to upload files you wish to share with your users. You can manage who has access to</p>
                <p className='tips1'>your files and what they can do, such as view & download, upload items and more.</p>
            </div>

            <div className="files">
                <p>Files & Folders</p>
            </div>
            <div className="search">
                <input className='input1' type="text" placeholder='Search Files & Folders...' />
            </div>

            <div className="wrapper">
                <div className="item">
                    <input className='check' type="checkbox" />
                    <p>Item name</p>
                </div>

                <div className="update">
                    <ul className='lists'>
                        <li>Last updated</li>
                        <li>Views</li>
                        <li>Favorites</li>
                        <li>Contributers</li>
                    </ul>
                </div>
            </div>

            <div className="wrapper">
                <div className="item">
                    <input className='check1' type="checkbox" />
                    <p className='mrkt'>Marketing Tools</p>
                </div>

                <div className="update">
                    <ul className='lists'>
                        <li>Jan 5,2022</li>
                        <li>10</li>
                        <li>0</li>
                        <li>Member</li>
                    </ul>
                </div>
            </div>

            <div className="wrapper">
                <div className="item">
                    <input className='check' type="checkbox" />
                    <p>Time Management tools</p>
                </div>

                <div className="update">
                    <ul className='lists'>
                        <li>Jan 10,2022</li>
                        <li>30</li>
                        <li>10</li>
                        <li>Member</li>
                    </ul>
                </div>
            </div>
            <div className="contact1">
            <h1><center>Contact</center></h1>
            <div className="name">
                <div className="first">First Name* <br />
                    <input className='in' type="text" />
                </div>
                <div className="last">Last name* <br />
                    <input className='in' type="text" />
                </div>
            </div>

            <div className="email">
                <div className="mail">Email* <br />
                    <input className='in' type="text" />
                </div>
                <div className="sub">Subject* <br />
                    <input className='in' type="text" />
                </div>
            </div>

            <div className="message">
                <p>Message*</p> 
                <textarea className='msg' name="" id=""></textarea>
            </div>

            <div className="submit">
                <input className='btn4' type="submit" />
            </div>
        
            <img className='img6' src="https://css-tianguis.com/wp-content/uploads/2020/03/google-maps-links-1024x546.png" alt="" />
            </div>

            <div className="footer">
                <div className="eve">
                    <h1>EVEREST</h1>
                    <p>500 Terry Francine Street, <br />
                    San Francisco, CA 94158 <br />
                    Mail: info@mysite.com <br />
                    Tel: 123-456-7890</p>
                </div>

                <div className="menu">
                    <h1>MENU</h1>
                    <ul className='list1'>
                        <li>About</li>
                        <li>Projects</li>
                        <li>Services</li>
                        <li>Plans & Pricing</li>
                        <li>Tools & Tips</li>
                        <li>Contact</li>
                        <li>Members</li>
                    </ul>
                </div>

                <div className="socials">
                    <h1>SOCIALS</h1>
                    <ul className='list2'>
                    <li>Facebook</li>
                    <li>Twitter</li></ul>
                    <p>© 2035 by JAMES CONSULTING. <br />
                    Powered and secured by Wix</p>
                </div>
            </div>
        </div>
    )
}

export default Tools

