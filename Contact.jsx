import React from 'react'

import { Link } from 'react-router-dom';

function Contact() {
    return (
        <>
        {/*pages*/}
            <div className="section-banner w-100">
                <div className="container">
                    <div className="section-banner-content">
                        <h2>contact</h2>
                        <ul>
                            <li>
                                <Link to="/">Home</Link> &nbsp;
                            </li>
                            <li>
                                <i className="bi bi-gear fs-6 pe-2"></i>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            {/*info*/}
            <section className="contact-section py-5 my-5">
                <div className="container">
                    <div className="section-title contact-title">
                        <h2 className="fw-bold">
                            get in touch with our <br />lovely team
                        </h2>
                    </div>


                    {/*formlar*/ }
                    <div className="row g-5">
                        <div className="col-lg-6 contact-info d-flex flex-column justify-content-center">
                            <div className="info-block d-flex">
                                <div className="info-icon me-3">
                                    <i className="fas fa-map-marker-alt"></i>
                                </div>
                                <div className="info-text">
                                    <h5>office adress</h5>
                                    <p className="mb-0">ttravel agecncy network </p>
                                    <p>balıkesir,Türkiye</p>
                                </div>
                            </div>
                            <div className="info-block d-flex">
                                <div className="info-icon me-3">
                                    <i className="fas fa-phone-alt"></i>
                                </div>
                                <div className="info-text">
                                    <h5>phone number</h5>
                                    <p className="mb-0">(226)551038</p>
                                    <p>(226)551038</p>
                                </div>
                            </div>
                            <div className="info-block d-flex">
                                <div className="info-icon me-3">
                                    <i className="fas fa-envelope"></i>
                                </div>
                                <div className="info-text">
                                    <h5>mail address</h5>
                                    <p className="mb-0">synappse@gmail.com</p>
                                    <p>synappse@gmail.com</p>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <form className="contact-form">
                                    <div className="mb-3">
                                        <input type="text" className="form-control" placeholder="full name" />
                                    </div>
                                    <div className="mb-3">
                                        <input type="email" className="form-control" placeholder="email address" />
                                    </div>
                                    <div className="mb-3">
                                        <input type="text" className="form-control" placeholder="phone number" />
                                    </div>
                                    <div className="mb-3">
                                        <input type="text" className="form-control" placeholder="subject" />
                                    </div>
                                    <div className="mb-3">
                                        <textarea className="form-control" rows="4" placeholder="type your message..."></textarea>
                                    </div>
                                    <button type="submit" className="btn w-100 fw-bold"></button>
                                </form>
                            </div>
                            <div className="contact-icons d-flex gap-2">
                                <i className="fab fa-facebook-f"></i>
                                <i className="fab fa-instagram"></i>
                                <i className="fab fa-pinterest-p"></i>
                                <i className="fab fa-linkedin-in"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Contact
