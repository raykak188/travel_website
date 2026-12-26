import React from 'react'
import './Services12.css'

function Services() {
  return (
    <div>

            <div className="services1">
                <p>SERVICES</p>
            </div>

            <div className="box">
                <div className="box1">
                    <img className='imgbox' src="https://static.wixstatic.com/media/84770f_8ca194a8244a42ae99f70c880b6ce9e6~mv2.jpeg/v1/fill/w_704,h_449,fp_0.50_0.50,q_80,usm_0.66_1.00_0.01,enc_auto/84770f_8ca194a8244a42ae99f70c880b6ce9e6~mv2.jpeg" alt="" />
                </div>
                <div className="box2">
                    <p>Free Consultation</p>
                    <p>45 min</p>
                    <button className='book'>Book Now</button>
                </div>
            </div>

            <div className="box">
                <div className="box1">
                    <img className='imgbox' src="https://static.wixstatic.com/media/82fcd3_0b475e3f9c2a4244aceaa58c1ca3c932~mv2.jpg/v1/fill/w_704,h_449,fp_0.50_0.50,q_80,usm_0.66_1.00_0.01,enc_auto/82fcd3_0b475e3f9c2a4244aceaa58c1ca3c932~mv2.jpg" alt="" />
                </div>
                <div className="box2">
                    <p>Project Management</p>
                    <p>45 min</p>
                    <button className='book'>Book Now</button>
                </div>
            </div>

            <div className="box">
                <div className="box1">
                    <img className='imgbox' src="https://static.wixstatic.com/media/82fcd3_0b475e3f9c2a4244aceaa58c1ca3c932~mv2.jpg/v1/fill/w_704,h_449,fp_0.50_0.50,q_80,usm_0.66_1.00_0.01,enc_auto/82fcd3_0b475e3f9c2a4244aceaa58c1ca3c932~mv2.jpg" alt="" />
                </div>
                <div className="box2">
                    <p>Operational Consulting</p>
                    <p>1 hr</p>
                    <p>$220</p>
                    <button className='book'>Book Now</button>
                </div>
            </div>

            <div className="box">
                <div className="box1">
                    <img className='imgbox' src="https://static.wixstatic.com/media/82fcd3_ee75c9f1b8e7451cbbf134f22529874e~mv2.jpg/v1/fill/w_704,h_449,fp_0.50_0.50,q_80,usm_0.66_1.00_0.01,enc_auto/82fcd3_ee75c9f1b8e7451cbbf134f22529874e~mv2.jpg" alt="" />
                </div>
                <div className="box2">
                    <p>Corporate Strategy</p>
                    <p>1 hr</p>
                    <p>$170</p>
                    <button className='book'>Book Now</button>
                </div>
            </div>

            <div className="box">
                <div className="box1">
                    <img className='imgbox' src="https://static.wixstatic.com/media/82fcd3_e66f8029559c412da564aead8063cd76~mv2.jpg/v1/fill/w_704,h_449,fp_0.50_0.50,q_80,usm_0.66_1.00_0.01,enc_auto/82fcd3_e66f8029559c412da564aead8063cd76~mv2.jpg" alt="" />
                </div>
                <div className="box2">
                    <p>Free Consultation</p>
                    <p>1 hr</p>
                    <p>$150</p>
                    <button className='book'>Book Now</button>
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

export default Services



