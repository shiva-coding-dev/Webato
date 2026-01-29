import { useState } from "react";
import "./luxoria.css";

const BASE_IMG_URL = "https://raw.githubusercontent.com/hngi/Team-Incredible-FE-Hotel-Moe/develop/";

function LuxoriaHome() {
    const [isNavOpen, setIsNavOpen] = useState(false);

    const toggleNav = () => {
        setIsNavOpen(!isNavOpen);
    };

    return (
        <div className="luxoria-wrapper">
            <section id="main-wrapper">
                <header className="home-header">
                    <img
                        src={`${BASE_IMG_URL}images/landingImage.jpg`}
                        className="home-image"
                        alt="home image"
                    />
                    <div className="nav-container">
                        <div id="nav-wrapper">
                            <nav>
                                <a className="navbar_brand" href="#">
                                    <img
                                        className="site-logo block"
                                        src={`${BASE_IMG_URL}images/Delight_Hotels.svg`}
                                        width="194"
                                        height="44"
                                        alt="site logo"
                                        style={{ display: "block" }}
                                    />
                                    <span className="text-white font-bold text-xl md:hidden">Delight Hotels</span>
                                </a>
                                <div className={`hamburger ${isNavOpen ? 'toggle' : ''}`} onClick={toggleNav}>
                                    <div className="line"></div>
                                    <div className="line"></div>
                                    <div className="line"></div>
                                </div>
                                <ul className={`link_container flex space-x-6 ${isNavOpen ? 'open' : ''}`}>
                                    <li className={isNavOpen ? 'fade' : ''}>
                                        <a href="#rooms">Rooms</a>
                                    </li>
                                    <li className={isNavOpen ? 'fade' : ''}>
                                        <a href="#facilities">Facilities</a>
                                    </li>
                                    <li className={isNavOpen ? 'fade' : ''}>
                                        <a href="#contact">Contact</a>
                                    </li>
                                    <button type="button" className="book-btn">
                                        <a href="#"> Book now</a>
                                    </button>
                                </ul>
                            </nav>
                        </div>
                    </div>
                </header>

                <section className="center-text">
                    <p>Welcome to Delight Hotels</p>
                    <p>Our Hotel and Resorts remain stylish, modern, and elegant. We offer hospitable services and we help to make travelling easy with our serene environment,
                        tasty meals, unique activities, nature and hospitality.</p>
                    <a href="#"> <button>Book Now</button></a>
                </section>

                {/* HOTEL INFO SECTIONS */}
                <section id="home-wrapper">
                    <div className="info-container">
                        <section className="home-grid">
                            <div className="home-grid__img">
                                <img src={`${BASE_IMG_URL}images/History.jpg`} alt="History" />
                            </div>
                            <div className="home-grid__text">
                                <p className="info__text--smallTitle">DELIGHT HOTELS</p>
                                <p className="info__text--bigTitle">Our History</p>
                                <p>
                                    Travelers throughout the world have always sought hospitable places to rest and eat. Although modern hotels feature conveniences such as televisions, en-suite showers and minibars, they fulfill the same purpose as ancient inns and boarding houses. The history of hotel and restaurant management goes back many years but has always involved the essential concept of hospitality. It all started in 1919, when Oluwaleke Adebayo bought his first hotel. Since then, we’ve led the industry with...
                                </p>
                                <input type="button" value="Read More" />
                            </div>
                        </section>

                        {/* ACCOMMODATION */}
                        <section className="home-grid grid-reverse" id="rooms">
                            <div className="home-grid__img">
                                <img src={`${BASE_IMG_URL}images/accommodation.jpg`} alt="Accommodation" />
                            </div>
                            <div className="home-grid__text">
                                <p className="info__text--smallTitle">COMFORTABILITY</p>
                                <p className="info__text--bigTitle">Accommodation</p>
                                <p> Each guest room and suite features mordern craftsmanship,
                                    creating an elegant and romantic aura through hand-painted
                                    headboards, handcrafted furnishings and original artwork.
                                    Our hotel offers decadent amenities, providing each guest room
                                    with high speed Wi-Fi, bottled water, luscious bath amenities,
                                    nightly turndown service, plush bathrobes and more at no extra charge.</p>

                                <a href="#"><input type="button" value="Check Room Rates" /></a>
                            </div>
                        </section>

                        <section className="home-grid">
                            <div className="home-grid__img">
                                <img src={`${BASE_IMG_URL}images/meals.jpg`} alt="Meals" />
                            </div>
                            <div className="home-grid__text">
                                <p className="info__text--smallTitle">DELICIOUS MEALS</p>
                                <p className="info__text--bigTitle">Mouth Watery Meals</p>
                                <p>
                                    Savor our satisfactory and mouth-watery food prepared with love and care by our professional chefs. We offer Italian, Mexican, Chinese cuisines and also our Nigerian traditional meals that do makes you feel completely at home. We promise you home away from home experience in our hotel.
                                </p>
                                <a href="#">
                                    <input type="button" value="Book Now" />
                                </a>
                            </div>
                        </section>

                        <section className="home-grid grid-reverse" id="facilities">
                            <div className="home-grid__img">
                                <img src={`${BASE_IMG_URL}images/facilities_and_services.jpg`} alt="Facilities" />
                            </div>
                            <div className="home-grid__text">
                                <p className="info__text--smallTitle">ACCESSIBILITY</p>
                                <p className="info__text--bigTitle">Facilities And Services</p>
                                <p>
                                    We have one of the best facilities in Lagos State for your comfortability and enjoyment.
                                    Facilities ranging from a well equipped gym, a steam room, spa, unisex hair and nair salon
                                    amongst others. These facilities also have professionals waiting to attend to you.
                                </p>
                                <a href="#">
                                    <input type="button" value="Book Now" />
                                </a>
                            </div>
                        </section>
                    </div>
                </section>

                <section className="white-section">
                    <div className="customers">
                        <p className="info__text--bigTitle">What Our Customers Say</p>
                        <div className="customer-image-container">
                            <img src={`${BASE_IMG_URL}images/customer (1).jpg`} alt="customer" />
                            <img src={`${BASE_IMG_URL}images/customer (2).jpg`} alt="customer" />
                            <img src={`${BASE_IMG_URL}images/customer_1.jpg`} alt="customer" />
                            <img src={`${BASE_IMG_URL}images/customer_2.jpg`} alt="customer" />
                            <img src={`${BASE_IMG_URL}images/customer_3.jpg`} alt="customer" />
                        </div>

                        <p> My experience in delight hotels was amazing. From the <br />environment to the meals, it made
                            my vacation more enjoyable.</p>
                        <p className="name">Romoke Odunga</p>

                        {/* Send a Message */}
                        <div className="message_text" id="contact">
                            <p className="info__text--bigTitle">Send A Message</p>
                            <p>Do you want to make enquiries or book one of our amazing services?</p>
                            <p>Our inbox is always open, kindly reach out to us and you will be </p>
                            <p>attended to as soon as we get it. Thank You!</p>

                            <a href="#"> <input type="button" className="message_button" value="Contact Us" /></a>
                        </div>
                    </div>

                    {/* footer */}
                    <footer>
                        <section id="inner-footer">
                            <ul>
                                <li><a href="#rooms">Rooms</a></li>
                                <li><a href="#facilities">Facilities</a></li>
                                <li><a href="#contact">Contact</a></li>
                            </ul>
                            <p>Delight Hotels Copyright 2020</p>
                        </section>
                    </footer>
                </section>
            </section>
        </div>
    );
}

export default LuxoriaHome;
