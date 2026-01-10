import React from "react";
import star from '../../assets/star.webp';
import DestinationImage1 from '../../../public/Destination-6.webp';
import DestinationImage2 from '../../../public/Destination-7.webp';
import DestinationImage3 from '../../../public/Destination-8.webp';

import travelIcon1 from '../../assets/travel-icon1.webp'
import travelIcon2 from '../../assets/travel-icon2.webp'

import tst1 from '../../assets/tst-1.webp';
import tst2 from '../../assets/tst-2.webp';
import tst3 from '../../assets/tst-3.webp';
import tst4 from '../../assets/tst-4.webp';
import travelexperienceimage1 from '../../assets/experience-image1.webp';
import travelexperienceimage2 from '../../assets/experience-image2.webp';
import travelexperienceimage3 from '../../assets/experience-image3.webp';
import travelplace from '../../assets/place-image.webp';
import placeelement from '../../assets/place-element.webp';
import { Splide, SplideSlide } from "@splidejs/react-splide";
import '@splidejs/react-splide/css';
import brandimage1 from '../../assets/brand-image1.webp';
import brandimage2 from '../../assets/brand-image2.webp';
import brandimage3 from '../../assets/brand-image3.webp';
import brandimage4 from '../../assets/brand-image4.webp';
import brandimage5 from '../../assets/brand-image5.webp';
import { Swiper, SwiperSlide } from "swiper/react";
import 'swiper/css';
import 'swiper/css/effect-cards';
import { EffectCards } from "swiper/modules";
import price1 from '../../assets/price-1.webp';
import price2 from '../../assets/price-2.webp';
import price3 from '../../assets/price-3.webp';
import price4 from '../../assets/price-4.webp';
import price5 from '../../assets/price-5.webp';
import price6 from '../../assets/price-6.webp';
import galleryimage1 from '../../assets/gallery-image1.webp';
import galleryimage2 from '../../assets/gallery-image2.webp';
import galleryimage3 from '../../assets/gallery-image3.webp';
import galleryimage4 from '../../assets/gallery-image4.webp';
import galleryimage5 from '../../assets/gallery-image5.webp';
import { Link } from "react-router-dom";

function About() {
    return (
        <>
            {/*Page Section*/}
            <div className="section-banner w-100">
                <div className="container">
                    <div className="section-banner-content">
                        <h2>About</h2>
                        <ul>
                            <li className="pe-2">
                                <Link to='/'>Home</Link>
                            </li>
                            <li>
                                <i className="bi bi-gear fs-6 pe-2"></i>
                                About
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            {/*Top Destination*/}
            <section className="top-destination py-5 my-5">
                <div className="container">
                    <div className="row pb-5">
                        <div className="col-12 text-center">
                            <div className="section-title top-destination-title">
                                
                                
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4 col-md-6">
                            <div className="top-destination-item w-100">
                                <div className="top-destination-image position-relative">
                                    <img src={DestinationImage1} alt="destination-image" />
                                    
                                </div>
                                <div className="top-destination-content">
                                    <div className="dest-title-price position-relative d-flex justify-content-between align-items-center border-b">
                                        <h3 className="dst-title fw-bolder fs-4 m-0">rome,italy</h3>
                                        
                                    </div>
                                    <div className="trip-time fs-5">
                                        <i className="fa-solid fa-location-arrow pe-1"></i>
                                        4days
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <div className="top-destination-item w-100">
                                <div className="top-destination-image position-relative">
                                    <img src={DestinationImage2} alt="destination-image" />
                                   
                                </div>
                                <div className="top-destination-content">
                                    <div className="dest-title-price position-relative d-flex justify-content-between align-items-center border-b">
                                        <h3 className="dst-title  fw-bolder fs-4 m-0" style={{ fontWeight: '800' }}>paris,france</h3>
                                        
                                    </div>
                                    <div className="trip-time fs-5">
                                        <i className="fa-solid fa-location-arrow pe-1"></i>
                                        4 days
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <div className="top-destination-item w-100">
                                <div className="top-destination-image position-relative">
                                    <img src={DestinationImage3} alt="destination-image" />
                                   
                                </div>
                                <div className="top-destination-content">
                                    <div className="dest-title-price position-relative d-flex justify-content-between align-items-center border-b">
                                        <h3 className="dst-title  fw-bolder fs-4 m-0" style={{ fontWeight: '800' }}>new york,usa</h3>
                                        
                                    </div>
                                    <div className="trip-time fs-5">
                                        <i className="fa-solid fa-location-arrow pe-1"></i>
                                        4days
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/*travel experience*/}
            <section className="travel-experience my-5">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 mb-4 mb-lg-0">
                            <div className="section-title travel-experience-title">
                                <div className="d-flex align-items-center gap-3 mb-3">
                                    <img src={star} alt="star-image" className="img-fluid" />
                                    <h3 className="m-0">get to know us</h3>
                                </div>
                                <h2>get the best travel experiance</h2>
                                <ul className="list-unstyled pt-4">
                                    <li className="d-flex align-items-center gap-3 pb-4">
                                        
                                        <div>
                                            <h4>friendly host</h4>
                                           
                                        </div>
                                    </li>
                                    
                                </ul>
                                <div className="travel-experience-btn d-flex flex-column flex-sm-row align-items-center gap-3 mt-4">
                                    <button className="btn custome-btn2">
                                        <a href="#">find out more </a>
                                    </button>
                                    <div className="travel-experience-user d-flex align-items-center ps-sm-4">
                                        <img src={tst1} alt="user" />
                                        <img src={tst2} alt="user" />
                                        <img src={tst3} alt="user" />
                                        <img src={tst4} alt="user" />
                                        <span className="ms-2">50+</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="row g-3">
                                <div className="col-sm-6 col-12 mb-3">
                                    <div className="travel-experience-image travel-experience-image-mb position-relative rounded-3 overflow-hidden">
                                        <img src={travelexperienceimage1} alt="america" className="img-fluid w-100" />
                                        <span className="position-absolute bottom-0 start-0 p-2 text-white">usa</span>
                                    </div>
                                </div>
                                <div className="col-sm-6 col-12 mb-3">
                                    <div className="travel-experience-image travel-experience-image-mb position-relative rounded-3 overflow-hidden">
                                        <img src={travelexperienceimage2} alt="africa" className="img-fluid w-100" />
                                        <span className="position-absolute bottom-0 start-0 p-2 text-white">africa</span>
                                    </div>
                                </div>
                                <div className="col-sm-6 col-12 mb-3">
                                    <div className="travel-experience-image travel-experience-image-mb position-relative rounded-3 overflow-hidden">
                                        <img src={travelexperienceimage3} alt="asia" className="img-fluid w-100" />
                                        <span className="position-absolute bottom-0 start-0 p-2 text-white">asia</span>
                                    </div>
                                </div>
                                <div className="col-sm-6 col-12 mb-3">
                                    <div className="travel-experience-image travel-experience-image-mb position-relative rounded-3 overflow-hidden">
                                        <img src={travelexperienceimage3} alt="europe" className="img-fluid w-100" />
                                        <span className="position-absolute bottom-0 start-0 p-2 text-white">europe</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section >
            {/* travel places*/}
            <section className="travel-places my-5 py-5">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-5 mb-4 mb-lg-0">
                            <div className="section-title travel-places-title">
                                <div className="d-flex align-items-center gap-3 mb-3">
                                    
                                </div>
                                <h2>The best travel spot for you and your friends.</h2>
                                <div className="travel-experience-btn mt-4">
                                    <div className="travel-experience-user d-flex align-items-center pb-2">
                                        <img src={tst1} alt="user" />
                                        <img src={tst2} alt="user" />
                                        <img src={tst3} alt="user" />
                                        <img src={tst4} alt="user" />
                                        <span className="ms-2">50+</span>
                                    </div>
                                    <p style={{ fontWeight: "700", fontSize: "1.3rem" }}>500k+ happy people</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-7 mb-4 mb-lg-0">
                            <div className="row align-items-center gy-4">
                                <div className="col-lg-6">
                                    <div className="travel-places-image">
                                        <img src={travelplace} alt="travel-place" className="img-fluid object-fit-cover" />
                                    </div>
                                </div>
                               
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/*reviews*/}
            <section className="business-banner my-5 py-5 overflow-hidden">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 mb-5">
                            <div className="section-title travel-places-title">
                                <div className="d-flex align-items-center gap-3">
                                    
                                </div>
                                <h2 className="m-0 p-0">what people say about us</h2>
                                
                                
                            </div>
                        </div>
                        <div className="col-lg-6 mb-3">
                            <Swiper
                                effect={'cards'}
                                grabCursor={true}
                                loop={true}
                                autoplay={true}
                                modules={[EffectCards]}
                                className="ab-tst-swiper"
                            >
                                <SwiperSlide>
                                    <div className="ab-tst-item w-100">
                                        <img src={tst1} alt="ab-tst-image" />
                                        <p className="fs-5 mb-5">The flexibility is unmatched. I saved money by couchsurfing on weekends and booked a private studio for my work week. The best of both worlds!</p>
                                        <div className="ab-tst-bottom d-flex justify-content-between align-items-center w-100">
                                            <div>
                                                <h3>carlos</h3>
                                                
                                            </div>
                                            <div className="ab-star">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="ab-tst-item w-100">
                                        <img src={tst2} alt="ab-tst-image" />
                                        <p className="fs-5 mb-5">Forget hotels. My host showed me hidden cafes and spots I would never have found on my own. This isn't just accommodation, it's an experience</p>
                                        <div className="ab-tst-bottom d-flex justify-content-between align-items-center w-100">
                                            <div>
                                                <h3>isabelle</h3>
                                                
                                            </div>
                                            <div className="ab-star">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="ab-tst-item w-100">
                                        <img src={tst3} alt="ab-tst-image" />
                                        <p className="fs-5 mb-5">Super easy to use app. I found a last-minute stay in London when my plans changed. A total life saver for any traveler</p>
                                        <div className="ab-tst-bottom d-flex justify-content-between align-items-center w-100">
                                            <div>
                                                <h3>misha</h3>
                                                
                                            </div>
                                            <div className="ab-star">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="ab-tst-item w-100">
                                        <img src={tst4} alt="ab-tst-image" />
                                        <p className="fs-5 mb-5">I was nervous about staying with a stranger, but it turned out to be the highlight of my trip. We cooked dinner together and shared amazing stories. Highly recommended!</p>
                                        <div className="ab-tst-bottom d-flex justify-content-between align-items-center w-100">
                                            <div>
                                                <h3>bendrick</h3>
                                                
                                            </div>
                                            <div className="ab-star">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            </Swiper>
                        </div>
                    </div>
                </div>
            </section>
            {/*price*/}
            <section className="my-5 py-5">
                <div className="container">
                    <div className="row">
                        <div className="col-12 mb-5">
                            <div className="section-title travel-places-title">
                                <div className="d-flex align-items-center gap-3">
                                    <img src={star} alt="star-image" className="img-fluid" />
                                    
                                </div>
                                <h2 className="m-0 p-0">Choose Your Travel Style</h2>
                            </div>
                        </div>
                        <div className="col-12">
                            <div className="row g-4 justify-content-center">
                                <div className="col-lg-4">
                                    <div className="card h-100 shadow-lg rounded-4 p-5 text-star border-0 price-card">
                                       
                                        <div className="d-flex justify-content-center my-4 w-100">
                                            <img src={price1} alt="tour1" className="object-fit-cover" width='70%' style={{ borderRadius: "100px" }} />
                                            <img src={price2} alt="tour2" className="rounded-circle ms-2 object-fit-cover" width='30%' />
                                        </div>
                                        <h4 className="fw-bold fs-1">Guest</h4>
                                        <p className="text-muted fs-5">Explore the world on a budget</p>
                                        <hr />
                                        <ul className="list-unstyled text-start card-price-list p-0">
                                            <li className="fs-5 fw-bold mb-3">
                                                <i className="fa-regular fa-circle-check pe-2"></i>
                                                Connect with locals
                                            </li>
                                            <li className="fs-5 fw-bold mb-3">
                                                <i className="fa-regular fa-circle-check pe-2"></i>
                                                Stay for free
                                            </li>
                                            <li className="fs-5 fw-bold mb-3">
                                                <i className="fa-regular fa-circle-check pe-2"></i>
                                                Verified profiles
                                            </li>
                                        </ul>
                                        <button className="btn custome-btn2 w-100">
                                            <a href="#" className="text-capitalize">
                                                get start
                                            </a>
                                        </button>
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                   <div className="card h-100 shadow-lg rounded-4 p-5 text-star border-0 price-card">
                                        
                                        <div className="d-flex justify-content-center my-4 w-100">
                                            <img src={price3} alt="tour3" className="object-fit-cover" width='70%' style={{ borderRadius: "100px" }} />
                                             <img src={price4} alt="tour2" className="rounded-circle ms-2 object-fit-cover" width='30%' />
                                        </div>
                                        <h4 className="fw-bold fs-1">Renter</h4>
                                        <p className="text-muted fs-5">Comfort and privacy guaranteed.</p>
                                        <hr />
                                        <ul className="list-unstyled text-start card-price-list p-0">
                                            <li className="fs-5 fw-bold mb-3">
                                                <i className="fa-regular fa-circle-check pe-2"></i>
                                                Private apartments
                                            </li>
                                            <li className="fs-5 fw-bold mb-3">
                                                <i className="fa-regular fa-circle-check pe-2"></i>
                                                Secure payments
                                            </li>
                                            <li className="fs-5 fw-bold mb-3">
                                                <i className="fa-regular fa-circle-check pe-2"></i>
                                                Premium listings
                                            </li>
                                        </ul>
                                        <button className="btn custome-btn2 w-100">
                                            <a href="#" className="text-capitalize">
                                                get start
                                            </a>
                                        </button>
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="card h-100 shadow-lg rounded-4 p-5 text-star border-0 price-card">
                                       
                                        <div className="d-flex justify-content-center my-4 w-100">
                                            <img src={price5} alt="tour3" className="object-fit-cover" width='70%' style={{ borderRadius: "100px" }} />
                                            <img src={price6} alt="tour2" className="rounded-circle ms-2 object-fit-cover" width='30%' />
                                        </div>
                                        <h4 className="fw-bold fs-1">Nomad</h4>
                                        <p className="text-muted fs-5">The ultimate hybrid experience.</p>
                                        <hr />
                                        <ul className="list-unstyled text-start card-price-list p-0">
                                            <li className="fs-5 fw-bold mb-3">
                                                <i className="fa-regular fa-circle-check pe-2"></i>
                                                Unlimited surfing
                                            </li>
                                            <li className="fs-5 fw-bold mb-3">
                                                <i className="fa-regular fa-circle-check pe-2"></i>
                                                Discounted rentals
                                            </li>
                                            <li className="fs-5 fw-bold mb-3">
                                                <i className="fa-regular fa-circle-check pe-2"></i>
                                                Priority support
                                            </li>
                                        </ul>
                                        <button className="btn custome-btn2 w-100">
                                            <a href="#" className="text-capitalize">
                                                get start
                                            </a>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                </div>
            </section>
            {/*gallery*/}
            <section className="gallery-grid my-5 mb-0">
                <div className="row">
                    <Swiper
                        slidesPerView={5}
                        autoplay={true}
                        loop={true}
                        className="gallery-swiper">
                        <SwiperSlide>
                            <div className="gallery-image">
                                <img src={galleryimage1} alt="gallery" className="img-fluid w-100" />
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="gallery-image">
                                <img src={galleryimage2} alt="gallery" className="img-fluid w-100" />
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="gallery-image">
                                <img src={galleryimage3} alt="gallery" className="img-fluid w-100" />
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="gallery-image">
                                <img src={galleryimage4} alt="gallery" className="img-fluid w-100" />
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="gallery-image">
                                <img src={galleryimage5} alt="gallery" className="img-fluid w-100" />
                            </div>
                        </SwiperSlide>

                    </Swiper>
                </div>
            </section>





        </>



    )




}
export default About