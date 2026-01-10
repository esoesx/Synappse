import React from 'react'
import { Link } from "react-router-dom";

import blogAuthor from '../../assets/blog-author.jpeg';
import blogAuthor1 from '../../assets/blog-author1.jpeg';
import blogAuthor2 from '../../assets/blog-author2.jpeg';
import blogAuthor3 from '../../assets/blog-author3.jpeg';
import blogAuthor4 from '../../assets/blog-author4.jpeg';

import blog1 from '../../assets/blog1.webp';
import blog2 from '../../assets/blog2.webp';
import blog3 from '../../assets/blog3.webp';
import blog4 from '../../assets/blog4.webp';
import blog5 from '../../assets/blog5.webp';



function Blog() {
    return (
        <>
            {/*page section*/}
            <div className="section-banner w-100">
                <div className="container">
                    <div className="section-banner-content">
                        <h2>blog</h2>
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

            
            {/*cards */}

            <div className="blog py-5">
                <div className="container">
                    <div className="row g-4 blog-page">
                        <div className="col-lg-8">
                            <div className="col-lg-12">
                                <div className="blog-card mb-4 shadow">
                                    <img src={blog1} className="card-img-top img-fluid" alt="Blog Image" />
                                    <div className="blog-card-body py-4">
                                        <div className="d-flex align-items-center mb-3">
                                            <div className="blog-img mt-4 ">
                                                <img src={blogAuthor} className="me-3" style={{ width: '90px', height: '90px' }} alt="Author" />
                                            </div>
                                        </div>
                                        <h3 className="card-title fw-bold mb-3">Beyond the Guidebook</h3>
                                        <p className="card-text mb-3">
                                           I arrived here with just a backpack and a lot of doubts. But standing on this peak, looking at the clouds, I finally found the peace I was searching for
                                        </p>
                                        
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-12">
                                <div className="blog-card mb-4 shadow">
                                    <img src={blog2} className="card-img-top img-fluid" alt="blog Image" />
                                    <div className="blog-card-body py-4">
                                        <div className="d-flex align-items-center mb-3">
                                            <div className="blog-img mt-4">
                                                <img src={blogAuthor1} className="me-3" style={{ width: '90px', height: '90px' }} alt="Author" />
                                            </div>
                                        </div>
                                        <h3 className="card-title fw-bold mb-3">Finding Peace at the Summit</h3>
                                        <p className="card-text mb-3">
                                           Waking up to this misty sunrise reminded me why I love travel. It’s not about the destination, it’s about the moments that take your breath away."
                                        </p>
                                       
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-12">
                                <div className="blog-card mb-4 shadow">
                                    <img src={blog3} className="card-img-top img-fluid" alt="blog Image" />
                                    <div className="blog-card-body py-4">
                                        <div className="d-flex align-items-center mb-3">
                                            <div className="blog-img mt-4">
                                                <img src={blogAuthor2} className="me-3" style={{ width: '90px', height: '90px' }} alt="Author" />
                                            </div>
                                        </div>
                                        <h3 className="card-title fw-bold mb-3">The Art of Getting Lost</h3>
                                        <p className="card-text mb-3">
                                            I bought a one-way ticket without a plan. Everyone said I was crazy, but getting lost in these mountains turned out to be the best decision of my life.
                                        </p>
                                        
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-12">
                                <div className="blog-card mb-4 shadow">
                                    <img src={blog4} className="card-img-top img-fluid" alt="blog Image" />
                                    <div className="blog-card-body py-4">
                                        <div className="d-flex align-items-center mb-3">
                                            <div className="blog-img mt-4">
                                                <img src={blogAuthor3} className="me-3" style={{ width: '90px', height: '90px' }} alt="Author" />
                                            </div>
                                        </div>
                                        <h3 className="card-title fw-bold mb-3">Strangers Become Family</h3>
                                        <p className="card-text mb-3">
                                            I arrived in a new city knowing absolutely no one. Three days later, I left with tears in my eyes and a promise to return. My host didn't just share their home; they shared their heart.
                                        </p>
                                        
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-12">
                                <div className="blog-card mb-4 shadow">
                                    <img src={blog5} className="card-img-top img-fluid" alt="blog Image" />
                                    <div className="blog-card-body py-4">
                                        <div className="d-flex align-items-center mb-3">
                                            <div className="blog-img mt-4">
                                                <img src={blogAuthor4} className="me-3" style={{ width: '90px', height: '90px' }} alt="Author" />
                                            </div>
                                        </div>
                                        <h3 className="card-title fw-bold mb-3">Hidden Gems & Local Secrets</h3>
                                        <p className="card-text mb-3">
                                            My host didn't just give me a key; he gave me a map to the secret spots only locals know. This isn't just a view, it's a memory I'll keep forever
                                        </p>
                                        
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="details mb-4">
                                <h4>search</h4>
                                <div className="input-group">
                                    <input type="search" className="form-control" placeholder="Search..." />
                                    <button className="btn" type="button"><i className="bi bi-search"></i></button>
                                </div>
                            </div>
                            <div className="categories-card border-0">
                                <h5 className="fw-bold mb-3">categories</h5>
                                <ul className="fw-bold mb-3">
                                    <li className="d-flex justify-content-between align-items-center py-2 border-top">
                                        <div className="d-flex align-items-center">
                                            <i className="bi bi-asterisk me-2"></i>
                                            <a href="#" className="text-decoration-none">adventure</a>
                                        </div>
                                        <span>2</span>
                                    </li>
                                </ul>
                                <ul className="fw-bold mb-3">
                                    <li className="d-flex justify-content-between align-items-center py-2 border-top">
                                        <div className="d-flex align-items-center">
                                            <i className="bi bi-asterisk me-2"></i>
                                            <a href="#" className="text-decoration-none">city tour</a>
                                        </div>
                                        <span>4</span>
                                    </li>
                                </ul>
                                <ul className="fw-bold mb-3">
                                    <li className="d-flex justify-content-between align-items-center py-2 border-top">
                                        <div className="d-flex align-items-center">
                                            <i className="bi bi-asterisk me-2"></i>
                                            <a href="#" className="text-decoration-none">cruises tour</a>
                                        </div>
                                        <span>3</span>
                                    </li>
                                </ul>
                                <ul className="fw-bold mb-3">
                                    <li className="d-flex justify-content-between align-items-center py-2 border-top">
                                        <div className="d-flex align-items-center">
                                            <i className="bi bi-asterisk me-2"></i>
                                            <a href="#" className="text-decoration-none">sea tour</a>
                                        </div>
                                        <span>2</span>
                                    </li>
                                </ul>
                            </div>
                            <div className="recent-card">
                                <h4>recent post</h4>
                                <div className="d-flex mb-4">
                                    <img src={blog1} className="me-3 img-fluid" alt="post Image" />
                                    <div>
                                        <small className="d-block"><i className="bi bi-calender2-week me-1"></i>may  5</small>
                                        <p>Island hop weather</p>
                                    </div>
                                </div>
                                <div className="d-flex mb-4">
                                    <img src={blog2} className="me-3 img-fluid" alt="post Image" />
                                    <div>
                                        <small className="d-block"><i className="bi bi-calendar2-week me-1"></i>may  5</small>
                                        <p>Island hop weather</p>
                                    </div>
                                </div>
                                <div className="d-flex mb-4">
                                    <img src={blog3} className="me-3 img-fluid" alt="post Image" />
                                    <div>
                                        <small className="d-block"><i className="bi bi-calendar2-week me-1"></i>may  5</small>
                                        <p>Island hop weather</p>
                                    </div>
                                </div>
                                <div className="d-flex mb-4">
                                    <img src={blog4} className="me-3 img-fluid" alt="post Image" />
                                    <div>
                                        <small className="d-block"><i className="bi bi-calendar2-week me-1"></i>may  5</small>
                                        <p>Island hop weather</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Blog
