import React, { useState } from "react";

import { Link } from "react-router-dom";

import DestinationImage1 from '../../../public/Destination-8.webp';
import DestinationImage2 from '../../../public/Destination-image-4.webp';
import DestinationImage3 from '../../../public/Destination-image-2.webp';
import DestinationImage4 from '../../../public/Destination-image-1.webp';



function DestinationDetails() {
    const images = [DestinationImage1, DestinationImage2, DestinationImage3, DestinationImage4]
    const [mainImage, setMainImage] = useState(images[0]);


    return (
        <>
            {/*Page Sec*/}
            <div className="section-banner w-100">
                <div className="container">
                    <div className="section-banner-content">
                        <h2>destination details</h2>
                        <ul>
                            <li className="pe-2">
                                <Link to='/'>Home</Link>
                            </li>
                            <li className="pe-2">
                                <Link to='/destinations'>Destinations</Link>
                            </li>

                            <li>
                                <i className="bi bi-gear fs-6 pe-2"></i>
                                About
                            </li>
                        </ul>

                    </div>
                </div>
            </div>

            {/*info +formlar */}

            <div className="destination-container">
                <div className="container my-5">
                    <div className="row g-4 destination-top">
                        <div className="col-lg-2 d-flex flex-column gap-2 h-100 destination-images">
                            {images.map((img, index) => (
                                <div
                                    key={index}
                                    className="destination-details-wrap d-flex cursor-pointer"
                                    onClick={() => setMainImage(img)}
                                    style={{ cursor: "pointer" }}
                                >
                                    <img src={img} alt="" className="img-fluid" />
                                </div>
                            ))}
                        </div>
                        <div className="col-lg-6 position-relative destination-main-image h-100">
                            <img src={mainImage} className="img-fluid w-100" alt="main-image" />
                        </div>
                    </div>
                    <h2 className="fw-bold mt-5 fs-1">new york ,usa</h2>
                    <div className="row">
                        <div className="col-lg-9">
                            <div className="row row-cols-2 row-cols-md-4 g-4 mt-2">
                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-building me-3 destination-details-icon"> </i>
                                    <div className="destination-details-info">
                                        accomodation:<br />
                                        <strong>5 star house </strong>
                                    </div>
                                </div>
                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-building me-3 destination-details-icon"> </i>
                                    <div className="destination-details-info">
                                        admission fee:<br />
                                        <strong>no </strong>
                                    </div>
                                </div>
                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-building me-3 destination-details-icon"> </i>
                                    <div className="destination-details-info">
                                        arrival city:<br />
                                        <strong>london</strong>
                                    </div>
                                </div>
                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-building me-3 destination-details-icon"> </i>
                                    <div className="destination-details-info">
                                        best session:<br />
                                        <strong>autmn</strong>
                                    </div>
                                </div>
                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-building me-3 destination-details-icon"> </i>
                                    <div className="destination-details-info">
                                        desparture city:<br />
                                        <strong>kathmandu</strong>
                                    </div>
                                </div>
                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-building me-3 destination-details-icon"> </i>
                                    <div className="destination-details-info">
                                        ınsurence:<br />
                                        <strong>cover 60% </strong>
                                    </div>
                                </div>
                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-building me-3 destination-details-icon"> </i>
                                    <div className="destination-details-info">
                                        free cancel:<br />
                                        <strong>yes</strong>
                                    </div>
                                </div>
                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-building me-3 destination-details-icon"> </i>
                                    <div className="destination-details-info">
                                        language :<br />
                                        <strong>english</strong>
                                    </div>
                                </div>
                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-building me-3 destination-details-icon"> </i>
                                    <div className="destination-details-info">
                                        01 guide:<br />
                                        <strong>guided</strong>
                                    </div>
                                </div>
                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-building me-3 destination-details-icon"> </i>
                                    <div className="destination-details-info">
                                        minimum age:<br />
                                        <strong>18 </strong>
                                    </div>
                                </div>
                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-building me-3 destination-details-icon"> </i>
                                    <div className="destination-details-info">
                                        hotel transfer:<br />
                                        <strong>available </strong>
                                    </div>
                                </div>
                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-building me-3 destination-details-icon"> </i>
                                    <div className="destination-details-info">
                                        maximum age:<br />
                                        <strong>55</strong>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row mt-5">
                        <div className="col-md-9">
                            <h2 className="fw-bold mt-5 fs-1">overwiev </h2>
                            <p className="fs-5">
                                blabla
                            </p>
                            <p className="fs-5">
                                bşabla
                            </p>
                        </div>
                    </div>
                </div>
                <div className="mt-5 row">
                    <div className="col-md-9">
                        <h2 className="fw-bold mt-5 fs-1">top </h2>
                        <p className="fs-5 mb-1">
                            blabla
                        </p>
                        <ul className="list-unstyled mt-3">
                            <li className="fs-5 mb-1">
                                <i className="bi bi-stars text-primary me-2"></i>
                                easily generate images with detailed text prompts
                            </li>
                            <li className="fs-5 mb-1">
                                <i className="bi bi-stars text-primary me-2"></i>
                                easily generate images with detailed text prompts
                            </li>
                            <li className="fs-5 mb-1">
                                <i className="bi bi-stars text-primary me-2"></i>
                                easily generate images with detailed text prompts
                            </li>
                            <li className="fs-5 mb-1">
                                <i className="bi bi-stars text-primary me-2"></i>
                                easily generate images with detailed text prompts
                            </li>
                            <li className="fs-5 mb-1">
                                <i className="bi bi-stars text-primary me-2"></i>
                                easily generate images with detailed text prompts
                            </li>
                            <li className="fs-5 mb-1">
                                <i className="bi bi-stars text-primary me-2"></i>
                                easily generate images with detailed text prompts
                            </li>
                        </ul>
                    </div>
                </div>
                
               
            </div>

        </>
    )

}
export default DestinationDetails