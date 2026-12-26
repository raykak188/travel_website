import React from 'react'
import './Plans12.css'

function Plans() {
    return (
        <div>

            <div className="growth">
                <center> <h1 className='innovation'>GROWTH AND INNOVATIONS PLANS</h1>
                    <p className='perform'> We help business improve their performances through innovations in products,services and strategy.</p></center>
            </div>


            <div className="best">
                <div className="dollarbox">
                    <p className='manage'>Management 101</p>
                    <p className='fifty'>$50</p>
                    <p className='actual'>Actualize your business model and boost your <br /> KPIs</p>
                    <p className='valid'>Valid for 3 months</p>
                    <button className='select'>Select</button>
                </div>


                <div className="dollarbox">
                    <p className='manage'>Financial Strategy</p>
                    <p className='fifty'>$100</p>
                    <p className='actual'>Add value and maximize your competitive <br /> advantage</p>
                    <p className='valid'> Valid for 6 months</p>
                    <button className='select'>Select</button>
                </div>

                <div className="dollarbox">
                    <p className='manage'>Data and digital Sol</p>
                    <p className='fifty'>$70</p>
                    <p className='actual'>Harness the power of technology to upgrade your <br /> business</p>
                    <p className='valid'>Valid for 12 months</p>
                    <button className='select'>Select</button>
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

export default Plans

