import React from 'react'
import './Project12.css'
import {Link} from 'react-router-dom'

function Project() {
  return (
    <div>
      

        <div className="projects">
            <p>PROJECTS</p>
        </div>

        <div className="wrap2">
            <div className="project1">
                <img className='pjimg' src="https://static.wixstatic.com/media/82fcd3_f5b2e31b2f244bc6abb664c10a1d8bc4~mv2.jpg/v1/crop/x_0,y_157,w_5500,h_3353/fill/w_876,h_536,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/GettyImages-1163568487.jpg" alt="" />
                <h3>PROJECT 1</h3>
                <p>I'm a paragraph. Click here to add your own text and edit <br /> me. It’s easy. Just click “Edit Text” or double click me to add <br /> your own content and make changes to the font. I’m a great <br /> place for you to tell a story and let your users know a little <br /> more about you.</p>
            </div>

            <div className="project1">
                <img className='pjimg' src="https://static.wixstatic.com/media/82fcd3_9a2239df57c946c485ee266996b123a5~mv2.jpg/v1/crop/x_1088,y_616,w_4412,h_2700/fill/w_876,h_536,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/GettyImages-1180038900.jpg" alt="" />
                <h3>PROJECT 2</h3>
                <p>I'm a paragraph. Click here to add your own text and edit <br /> me. It’s easy. Just click “Edit Text” or double click me to add <br /> your own content and make changes to the font. I’m a great <br /> place for you to tell a story and let your users know a little <br /> more about you.</p>
            </div>
        </div>

        <div className="wrap3">
            <div className="project1">
                <img className='pjimg' src="https://static.wixstatic.com/media/82fcd3_279d841331e2451fa21f0e987ef4a325~mv2.jpg/v1/crop/x_0,y_54,w_2000,h_1224/fill/w_876,h_536,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/GettyImages-1175414010.jpg" alt="" />
                <h3>PROJECT 3</h3>
                <p>I'm a paragraph. Click here to add your own text and edit <br /> me. It’s easy. Just click “Edit Text” or double click me to add <br /> your own content and make changes to the font. I’m a great <br /> place for you to tell a story and let your users know a little <br /> more about you.</p>
            </div>

            <div className="project1">
                <img className='pjimg' src="https://static.wixstatic.com/media/82fcd3_7eb8f2488b994e01aa6fa3ad938df939~mv2.jpg/v1/crop/x_0,y_319,w_6986,h_4274/fill/w_876,h_536,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/GettyImages-1210182374.jpg" alt="" />
                <h3>PROJECT 4</h3>
                <p>I'm a paragraph. Click here to add your own text and edit <br /> me. It’s easy. Just click “Edit Text” or double click me to add <br /> your own content and make changes to the font. I’m a great <br /> place for you to tell a story and let your users know a little <br /> more about you.</p>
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

export default Project


