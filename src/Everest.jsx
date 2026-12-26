import React from 'react'
import './Everest1.css'
import {Link} from 'react-router-dom'

function Everest() {
    return (
        <div>
           
            <div className="img">
                <img className='img1' src="https://static.wixstatic.com/media/82fcd3_47a465bb9c6f4b52a0cc83f281806af8~mv2.jpg/v1/fill/w_2000,h_1080,al_c,q_90,enc_avif,quality_auto/82fcd3_47a465bb9c6f4b52a0cc83f281806af8~mv2.jpg" alt="" />
                <div className="text-frame">
                    <h2>Developing Innovative Strategies</h2>
                    <h1>ACHIEVING GROWTH</h1>
                    <button className='btn1'><b>Free Consultation</b></button>
                </div>
            </div>

            <div className="spc">
            <div className="services">
                <h1>SERVICES</h1>
                <p>I'm a paragraph. Click here to add your <br /> own text and edit me. It’s easy. Just click <br /> “Edit Text” or double click me to add your <br /> own content and make changes to the font. <br /> I’m a great place for you to tell a story and <br /> let your users know a little more about you.</p>
                <button className='btn2'>More info</button>
            </div>

            <div className="services">
                <h1>PROJECTS</h1>
                <p>I'm a paragraph. Click here to add your <br /> own text and edit me. It’s easy. Just click <br /> “Edit Text” or double click me to add your <br /> own content and make changes to the font. <br /> I’m a great place for you to tell a story and <br /> let your users know a little more about you.</p>
                <button className='btn2'>More info</button>
            </div>

            <div className="services">
                <h1>CLIENTS</h1>
                <p>I'm a paragraph. Click here to add your <br /> own text and edit me. It’s easy. Just click <br /> “Edit Text” or double click me to add your <br /> own content and make changes to the font. <br /> I’m a great place for you to tell a story and <br /> let your users know a little more about you.</p>
                <button className='btn2'>More info</button>
            </div>
        </div>

        <div className="about">
        <div className="img3">
            <img className='img4' src="https://static.wixstatic.com/media/82fcd3_96376843bac9407bb5b50891b78b6210~mv2.jpg/v1/fill/w_1898,h_1019,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/82fcd3_96376843bac9407bb5b50891b78b6210~mv2.jpg" alt="" />
        </div>
        <div className="about-content">
            <h1>ABOUT US</h1>
            <p className='para1'>I'm a paragraph. Click here to add your own text and edit me. It’s easy. Just click <br /> “Edit Text” or double click me to add your own content and make changes to the font. Feel free <br /> to drag and drop me anywhere you like on your page. I’m a great place for you to tell a <br /> story and let your users know a little more about you.</p>
            <p className='para1'>This is a great space to write a long text about your company and your services. You can <br /> use this space to go into a little more detail about your company. Talk about your team <br /> and what services you provide. Tell your visitors the story of how you came up with the idea <br /> for your business and what makes you different from your competitors. Make your <br /> company stand out and show your visitors who you are.</p>
            <button className='btn3'>Learn more</button>
        </div>
        </div>

        <div className="testimonals">
           <center><h1>Testimonals</h1>
            <i>“I'm a testimonial. Click to edit me and add text that <br /> says something nice about you and your services.”</i>
            <b><p>Marketing Director</p></b>
            <p>Brad Stevans</p></center>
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

export default Everest




