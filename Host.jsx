import React from 'react';
import { Link } from 'react-router-dom';
import host1 from '../../assets/host1.webp';
import host2 from '../../assets/host2.webp';
import host3 from '../../assets/host3.webp';
import host4 from '../../assets/host4.webp';
import host5 from '../../assets/host5.webp';
import host6 from '../../assets/host6.webp';
import host7 from '../../assets/host7.webp';
import host8 from '../../assets/host8.webp';
import host9 from '../../assets/host9.webp';
import host10 from '../../assets/host10.webp';


const hostData = [
    { id: 1, name: "roma", location: "Roma, İtalia", image: host1 },
    { id: 2, name: "Paris", location: "Paris, France", image: host2 },
    { id: 3, name: "NY Modern Loft", location: "New York, USA", image: host3 },
    { id: 4, name: "Hamburg", location: "hamburg, Germany ", image: host4 },
    { id: 5, name: "NY Modern Loft", location: "New York, USA", image: host5 },
    { id: 6, name: "NY Modern Loft", location: "New York, USA", image: host6 },
    { id: 7, name: "NY Modern Loft", location: "New York, USA", image: host7 },
    { id: 8, name: "NY Modern Loft", location: "New York, USA", image: host8 },
    { id: 9, name: "NY Modern Loft", location: "New York, USA", image: host9 },
    { id: 10, name: "NY Modern Loft", location: "New York, USA", image: host10 }

];

function Host() {
    return (
        <>
            <div className="section-banner w-100">
                <div className="container">
                    <div className="section-banner-content">
                        <h2>Hostlar</h2>
                        <ul>
                            <li><Link to='/'>home</Link></li>
                            <li><i className="bi bi-chevron-right mx-2"></i></li>
                            <li>Host</li>
                        </ul>
                    </div>
                </div>
            </div>

            <section className="py-5">
                <div className="container">
                    <div className="section-title text-center mb-5">
                        <h2>popular hosts</h2>

                    </div>

                    <div className="row g-4">
                        {hostData.map(host => (
                            <div className="col-lg-4 col-md-6" key={host.id}>
                                <Link to={`/host/${host.id}`} className="text-decoration-none">
                                    <div className="host-card h-100 position-relative overflow-hidden rounded-4 shadow-lg">
                                        <img
                                            src={host.image}
                                            className="card-img-top w-100"
                                            style={{ height: '300px', objectFit: 'cover' }}
                                            alt={host.name}
                                        />
                                        <div className="host-overlay position-absolute bottom-0 start-0 end-0 p-4 text-white">
                                            <div style={{ background: 'rgba(0,0,0,0.7)', padding: '20px', borderRadius: '15px' }}>
                                                <h3 className="fw-bold mb-2">{host.name}</h3>
                                                <p className="mb-3">{host.location}</p>

                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}

export default Host;
