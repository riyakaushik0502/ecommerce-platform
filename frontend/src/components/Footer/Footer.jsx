import "./Footer.css";

import {
    FaFacebook,
    FaInstagram,
    FaTwitter,
    FaLinkedin,
    FaGithub,
    FaGooglePlay,
    FaApple
} from "react-icons/fa";


function Footer(){

    return(

        <footer className="footer">


            <div className="footer-container">


                {/* Company */}

                <div className="footer-section">

                    <h2 className="footer-logo">
                        🛍 ShopEasy
                    </h2>


                    <p>
                        Your one stop destination for
                        quality products at amazing prices.
                    </p>


                    <div className="social-icons">

                        <FaFacebook/>

                        <FaInstagram/>

                        <FaTwitter/>

                        <FaLinkedin/>

                        <FaGithub/>

                    </div>


                </div>




                {/* Quick Links */}

                <div className="footer-section">

                    <h3>
                        Quick Links
                    </h3>


                    <a href="#">
                        Home
                    </a>


                    <a href="#">
                        Products
                    </a>


                    <a href="#">
                        Categories
                    </a>


                    <a href="#">
                        Deals
                    </a>


                    <a href="#">
                        Cart
                    </a>


                </div>




                {/* Customer Service */}

                <div className="footer-section">

                    <h3>
                        Customer Service
                    </h3>


                    <a href="#">
                        Contact Us
                    </a>


                    <a href="#">
                        Shipping Policy
                    </a>


                    <a href="#">
                        Return Policy
                    </a>


                    <a href="#">
                        Privacy Policy
                    </a>


                    <a href="#">
                        Terms & Conditions
                    </a>


                </div>




                {/* App Download */}

                <div className="footer-section">


                    <h3>
                        Download App
                    </h3>


                    <p>
                        Get our mobile app
                    </p>


                    <button className="app-btn">

                        <FaGooglePlay/>

                        Google Play

                    </button>



                    <button className="app-btn">

                        <FaApple/>

                        App Store

                    </button>


                </div>


            </div>



            <div className="footer-bottom">


                © 2026 ShopEasy.
                All Rights Reserved.


            </div>


        </footer>

    );

}


export default Footer;