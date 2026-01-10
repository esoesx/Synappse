import React from "react";
import { Link } from 'react-router-dom';

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade'
import { Navigation, EffectFade, Autoplay } from 'swiper/modules';

import { Splide, SplideTrack, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';
import { AutoScroll } from '@splidejs/splide-extension-auto-scroll';

//Data
import Destination from './../Destination.json'

import btnArrow from './../../assets/btn-arrow.svg'
import plane from './../../assets/plane.svg'

import about1 from './../../assets/about-image-1.webp'
import about2 from './../../assets/about-image-2.webp'
import checkImg from './../../assets/about-check.svg'

import tst1 from './../../assets/tst-1.webp'
import tst2 from './../../assets/tst-2.webp'
import tst3 from './../../assets/tst-3.webp'
import tst4 from './../../assets/tst-4.webp'
import abElement1 from './../../assets/about-element-1.webp'
import abElement2 from './../../assets/about-element-2.webp'
import abElement3 from './../../assets/about-element-3.webp'
import DiscoverImg1 from './../../assets/Discover-image-1.webp'
import DiscoverImg2 from './../../assets/Discover-image-2.webp'
import DiscoverImg3 from './../../assets/Discover-image-3.webp'
import DiscoverImg4 from './../../assets/Discover-image-4.webp'
import steps1 from './../../assets/steps-1.svg'
import steps2 from './../../assets/steps-2.svg'
import steps3 from './../../assets/steps-3.svg'
import FeatureImg1 from './../../assets/Feature-image-1.webp'
import FeatureImg2 from './../../assets/Feature-image-2.webp'
import offerBG1 from './../../assets/offer-bg-1.webp'
import offerBG2 from './../../assets/offer-bg-2.webp'
import quote from './../../assets/quote-left.png'
import testBG from './../../assets/test-bg.webp'
import testimg01 from './../../assets/tst-image-1.webp'
import testimg02 from './../../assets/tst-3.webp'
import blog1 from './../../assets/blog1.webp'
import blog2 from './../../assets/blog2.webp'
import blog3 from './../../assets/blog3.webp'
import footer1 from './../../assets/footer.webp'
function Index() {
  return (
    <>
      {/*HeroS*/}
      <Swiper
        modules={[Navigation, EffectFade, Autoplay]}
        slidesPerView={1}
        spaceBetween={30}
        loop={true}
        autoplay={true}
        effect={"fade"}
        navigation={{
          prevEl: '.swiper-prev',
          nextEl: '.swiper-next',
        }}
        className='overflow-hidden'
      >
        {/*hero slider yazılar */}
        <SwiperSlide>
          <div className="hero hero1 d-flex flex-column justify-content-center align-items-center">
            <div className="hero-content w-100 d-flex flex-column justify-content-center align-items-center">
              <h2 className='text-white'>different</h2>
              <h1 className='text-white'>cultures</h1>

            </div>
          </div>

        </SwiperSlide>


        <SwiperSlide>
          <div className="hero hero2 d-flex flex-column justify-content-center align-items-center">
            <div className="hero-content w-100 d-flex flex-column justify-content-center align-items-center">
              <h2 className='text-white'>travel more</h2>
              

            </div>
          </div>

        </SwiperSlide>


        <SwiperSlide>
          <div className="hero hero3 d-flex flex-column justify-content-center align-items-center">
            <div className="hero-content w-100 d-flex flex-column justify-content-center align-items-center">
              <h2 className='text-white'>different</h2>
              <h1 className='text-white'>cultures</h1>

            </div>
          </div>

        </SwiperSlide>
        <i className="bi bi-arrow-left-short swiper-btn swiper-prev"></i>
        <i className="bi bi-arrow-right-short swiper-btn swiper-next"></i>


      </Swiper>
      {/*Destinationscard*/}
      <div className="destinations py-5 my-5">
        <div className="section-title">
          <div className="text-center d-flex flex-column align-items-center justify-content-center gap-3">
            <span className="d-flex align-items-center gap-2">
              
            </span>
            <h2>top house</h2>
            
          </div>
        </div>

        <div className="destinations-wrapper mt-5">
          <Splide
            hasTrack={false}
            options={{
              type: 'loop',
              drag: 'free',
              focus: 'center',
              gap: 50,
              perPage: 3,
              arrows: false,
              pagination: false,
              AutoScroll: {
                speed: 1,
                autoStart: true,
              },
              breakpoints: {
                1199: { perPage: 3 },
                911: { perPage: 2 },
                767: { perPage: 2 },
                575: { PerPage: 1 },
                0: { perPage: 1 },

              }
            }}
            extensions={{ AutoScroll }}
          >
            {/*firstpageımages*/}
            <SplideTrack>
              {Destination.map(dest => (
                <SplideSlide key={dest.id}>
                  <div className="dest-card position-relative">
                    <div className="dest-img overflow-hidden rounded">
                      <img src={dest.image} className='img-fluid' alt={dest.name} />
                      <span className='dest-price position-absolute top-0 end-0'>{dest.price}</span>
                    </div>
                    <div className="dest-content p-4 rounded border top-0 start-0 mt-3 position-absolute">
                      <i className="fa-solid fa-arrow-right dest-arrow position-absolute"></i>
                      <h2>{dest.name}</h2>
                      <p>{dest.pere}</p>
                      <div className="dest-day border-top pt-3">
                        <i className="bi bi-send-fill me-2"></i>
                        <span>{dest.days}</span>
                      </div>
                    </div>
                  </div>

                </SplideSlide>
              ))}
            </SplideTrack>

          </Splide>
          
        </div>

      </div>
      {/* About*/}
      <div className="about py-5">
        <div className="container">
          <div className="row">
            <div className="section-title about-title">
              <div className="text-center d-flex flex-column align-items-start justify-content-center gap-3">
                <span className="d-flex align-items-center gap-2">
                  <img src={plane} className='img-fluid' alt="" />
                  <span>about our page</span>
                  <img src={plane} className='img-fluid' alt="" />
                </span>
                
                <p><h2>explore the world with us</h2></p>
                <p><h4>meet with the new people and make yourself unforgetteble memories </h4></p>
              </div>
            </div>

            <div className="row about-cols">
              <div className="col-md-6">
                

                <div className="col-md-6 about-cols p-3  ">
                  <h4 className="my-3"><img src={checkImg} className='img-fluid pe-2' alt="" />detailed</h4>
                  <h4 className="my-3"><img src={checkImg} className='img-fluid pe-2' alt="" />save your budget</h4>
                  <h4 className="my-3"><img src={checkImg} className='img-fluid pe-2' alt="" />free consular</h4>
                </div>
              </div>

              <div className="about-bottom mt-5 d-flex gap-4">

                <div className="about-col-box d-flex align-items-center">
                  <div className="about-col-box-img">
                    <img src={tst1} className='img-fluid' alt="" />
                    <img src={tst2} className='img-fluid' alt="" />
                    <img src={tst3} className='img-fluid' alt="" />
                    <img src={tst4} className='img-fluid' alt="" />
                  </div>
                  <p className="ms-4 m-0 fs-5">satisfied clients</p>
                  
                </div>
                
              </div>
              
              <div className="col-lg-6 about-img">
                <img src={about1} className='img-fluid about1' alt="" />
                <img src={abElement1} className='img-fluid abElement-1 position-absolute' alt="" />
                <img src={abElement2} className='img-fluid abElement-2 position-absolute' alt="" />
                

              </div>
            </div>

          </div>
        </div>
      </div>
      {/* Discover üçlü kartlar*/}
      <div className="discover py-5">
        <div className="section-title">
          <div className="text-center d-flex flex-column align-items-center justify-content-center gap-3">
            <span className="d-flex align-items-center gap-2">
              
            </span>
            
          </div>
        </div>
        <div className="row px-5 my-5 mx-0 gap-3 align-items-center justify-content-center">
          <div className="col-lg-2 discover-card position-relative">
            <img src={DiscoverImg1} className='img-fluid' alt="" />
            <div className="discover-card-content position-absolute d-flex flex-column align-items-center justify-content-center text-center">
              <span><i className="bi bi-geo-alt-fill"></i>Social Events</span>
              <h2 className="mt-4">Community Meetups</h2>
            </div>
          </div>
          <div className="col-lg-2 discover-card position-relative">
            <img src={DiscoverImg2} className='img-fluid' alt="" />
            <div className="discover-card-content position-absolute d-flex flex-column align-items-center justify-content-center text-center">
              <span><i className="bi bi-geo-alt-fill"></i>Cozy Stays</span>
              <h2 className="mt-4">Unique Homes</h2>
            </div>
          </div>
          <div className="col-lg-2 discover-card position-relative">
            <img src={DiscoverImg3} className='img-fluid' alt="" />
            <div className="discover-card-content position-absolute d-flex flex-column align-items-center justify-content-center text-center">
              <span><i className="bi bi-geo-alt-fill"></i>Road Trips</span>
              <h2 className="mt-4">Adventures</h2>
            </div>
          </div>
         
        </div>

       

      </div>
      {/* Working Steps*/}
      <div className="working py-5 position-relative">
        <img src={FeatureImg1} className='featureImg featureImg1 img-fluid position-absolute' alt="" />
        <img src={FeatureImg2} className='featureImg featureImg2 img-fluid position-absolute' alt="" />
        <div className="container">
          <div className="row">
            <div className="section-title about-title">
              <div className="flex-column d-flex align-items-start justify-content-start gap-3">
                <span className="d-flex align-items-start gap-2">
                  
                  
                </span>
                
                <p><h1>Why Choose Us?</h1></p>
              </div>
            </div>
          </div>
          <div className="row mt-5 gap-3">

            <div className="col-lg-4 step-card rounded border d-flex flex-column gap-3">
              <div className="step-img rounded">
                <img src={steps1} className='img-fluid' alt="" />

              </div>
              <div className="step-content">
                <h2>Explore Locally</h2>
                <p>Discover hidden gems and stay in neighborhoods where locals live, not just tourist traps</p>
              </div>
            </div>
            <div className="col-lg-4 step-card rounded border d-flex flex-column gap-3">
              <div className="step-img step-img2 rounded">
                <img src={steps2} className='img-fluid' alt="" />

              </div>
              <div className="step-content">
                <h2>Flexible Booking</h2>
                <p>Choose to pay for a private rental or connect with a host for a free cultural exchange.</p>
              </div>
            </div>
            <div className="col-lg-4 step-card rounded border d-flex flex-column gap-3">
              <div className="step-img step-img3 rounded">
                <img src={steps3} className='img-fluid' alt="" />

              </div>
              <div className="step-content">
                <h2>Safe Travels</h2>
                <p>Whether you rent or surf, enjoy peace of mind with our verified hosts and secure platform.</p>
              </div>
            </div>
          </div>


        </div>
      </div>
      {/* Testimonials */}
      <div className="testimonial py-5 position-relative">
        <img src={testBG} alt="img-testiminoals" className='img-fluid test-img position-absolute' />
        <img src={testBG} alt="img-testimionials" className='img-fluid test-img-2 position-absolute' />

        <div className="section-title test-title">
          <div className="text-center d-flex flex-column gap-3 justify-content center">
            <span className='d-flex align-items-center gap-2'>
              
            </span>
            <h4>The Best of Both Worlds</h4>
            
          </div>
        </div>
      </div>
      <div className="container mt-5">
        <div className="row">
          <Swiper
            slidesPerView={1}
            spaceBetween={10}
            loop={true}
            className='test-Swiper'
          >

            {/*comments */}
            <SwiperSlide>
              <div className="row align-items-center">
                <div className="col-lg-6">
                  <div className="testimonial-img d-flex align-items-center justify-content-center">
                    <img src={testimg01} alt="" className='img-fluid' />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="test-content">
                    <img src={quote} alt="" className='img-fluid test-content-img' />
                    <p className='test-pare'>
                      This platform gave me the freedom to travel longer! I saved money by surfing with locals and booked private studios when I needed to code. It's the perfect balance
                    </p>
                    <div className="test-stars">
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                    </div>
                    <div className="test-user mt-3 d-flex align-items-center gap-2">
                      <img src={testimg02} alt="" className='img-fluid' />
                    </div>
                    <div className="test-user-info">
                      <h3>jensen</h3>
                      <p className='m-0'>web developer</p>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="row align-items-center">
                <div className="col-lg-6">
                  <div className="testimonial-img d-flex align-items-center justify-content-center">
                    <img src={testimg01} alt="" className='img-fluid' />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="test-content">
                    <img src={quote} alt="" className='img-fluid test-content-img' />
                    <p className='test-pare'>
                     The ultimate flexibility for a digital nomad. I book a private apartment for deep work weeks, then switch to a social stay to meet locals and recharge my creativity. It’s the perfect balance of focus and fun.
                    </p>
                    <div className="test-stars">
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                    </div>
                    <div className="test-user mt-3 d-flex align-items-center gap-2">
                      <img src={testimg02} alt="" className='img-fluid' />
                    </div>
                    <div className="test-user-info">
                      <h3>kesha</h3>
                      <p className='m-0'>Freelance Graphic Designer</p>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
      {/*Banner*/}
      <div className="blog-banner py-5 container-fluid d-flex justify-content-center align-items-center">
        <div className="container banner-title section-title d-flex text-center">
          
          <div className="btn-box mt-5">
            <button className='btn custom-btn1'>
              learn more
              <img src={btnArrow} className='img-fluid ms-2' alt="" />
            </button>
          </div>
        </div>
      </div>


      {/*Blog*/}
      <div className="container py-5">
        <div className="row align-items-center">
          <div className="col-md-6 section-title blog-title">
            <span className="text-primary fw-bold">blog</span>
          

          </div>
          <div className="col-md-6">
            
          </div>
        </div>
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <div className="card blog-card border-0 overflow-hidden">
              <div className="blog-img">
                <img src={blog1} className='card-img' alt="" />
              </div>
              <div className="card-img-overplay d-flex flex-column justify-content-end blog-overlay">
                <span>read more</span>
                <div className="detail">
                  <h5 className="card-title fw-bold">my host journey</h5>
                  <p className="card-text">The Art of Hosting</p>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="card blog-card border-0 overflow-hidden">
              <div className="blog-img">
                <img src={blog2} className='card-img' alt="" />
              </div>
              <div className="card-img-overplay d-flex flex-column justify-content-end blog-overplay">
                <span>read more</span>
                <div className="detail">
                  <h5 className="card-title fw-bold">How opening my home changed my life</h5>
                  <p className="card-text">How to decide your next stay style</p>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="card blog-card border-0 overflow-hidden">
              <div className="blog-img">
                <img src={blog3} className='card-img' alt="" />
              </div>
              <div className="card-img-overplay d-flex flex-column justify-content-end blog-overplay">
                <span>read more</span>
                <div className="detail">
                  <h5 className="card-title fw-bold">Top tips for your first adventure alone.</h5>
                  <p className="card-text">jared p.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="text-center mt-4">
        
        </div>
      </div>
      {/*Footer*/}
      <div className="container-fluid">
        <div className="row">
          <div className="row footer-hand align-items-center px-3 px-md-5 py-4">
            <div className="col-12 col-md-6 mb-3 mb-md-0 footer-title section-title text-center text-md-start">
              <h2>subscribe for more</h2>
            </div>
            <div className="col-12 col-md-6">
              <div className="input-box d-flex flex-column">
                <input type="email" placeholder='enter your email' className='form-control custom-input p-3 w-100' />
              </div>
              <div className="btn-box">
                <button className="btn custom-btn1">
                  learn more
                  <img src={btnArrow} className='img-fluid ms-2' lat="" />
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="row px-3 px-md-5 py-4">
          <div className="col-12 col-md-6 mb-4 mb-md-0 text-start text-md-start">
            <a href="#" className='logo text-dark fw-bold d-block mb-2  navbar-brand'><span>synappse</span></a>
            
            <ul className="d-flex justify-content-center justify-content-md-start gap-3 list-unstyled social-icons mt-3">
              <li><i className="ri-facebook-circle-fill fs-4"></i></li>
              <li><i className="ri-youtube-fill fs-4"></i></li>
              <li><i className="ri-ınstagram-fill fs-4"></i></li>
              <li><i className="ri-linkedin-box-fill fs-4"></i></li>
            </ul>
          </div>
          <div className="col-12 col-md-6">
            <div className="row mt-4 mt-md-5 text-center text-md-start">
              <div className="col-12 col-md-4 mb-3 mb-md-0">
                <ul className="footer-links text-start">
                  <li><a href="#">about</a></li>
                  <li><a href="#">services</a></li>
                  <li><a href="#">login</a></li>
                  <li><a href="#">flihgts</a></li>
                </ul>
              </div>
              <div className="col-12 col-md-4 mb-3 mb-md-0">
                <ul className="footer-links text-start">
                  <li><a href="#">booking</a></li>
                  <li><a href="#">FAQ</a></li>
                  <li><a href="#">hotels</a></li>
                  <li><a href="#">team</a></li>
                </ul>
              </div>
              <div className="col-12 col-md-4 mb-3 mb-md-0">
                <ul className="footer-links text-start">
                  <li><a href="#">terms & use</a></li>
                  <li><a href="#">sitemap</a></li>
                  <li><a href="#">contact us</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-4 mt-md-0 px-3 px-md-0 text-center text-md-start">
            <img src={footer1} className='img-fluid' alt="" />
          </div>
        </div>
      </div>
      {/*Footer bottom*/}
      <div className="footer-bottom container-fluid text-white bg-dark p-2 text-center">
        <p className="mb-0 small">2025 <strong>synappse</strong> - all rights reserved.</p>
      </div>


    </>
  )
}

export default Index
