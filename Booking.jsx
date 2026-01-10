import React from 'react';
import { Link } from 'react-router-dom';
import booking1 from '../../assets/booking1.webp';
import booking2 from '../../assets/booking2.webp';
import booking3 from '../../assets/booking3.webp';
import booking4 from '../../assets/booking4.webp';
import booking5 from '../../assets/booking5.webp';
import booking6 from '../../assets/booking6.webp';
import booking7 from '../../assets/booking7.webp';
import booking8 from '../../assets/booking8.webp';
import booking9 from '../../assets/booking9.webp';
import booking10 from '../../assets/booking10.webp';

const hostData = [
  { id: 1, name: "Roma", location: "Roma, İtalya", price: "$250", image: booking1 },
  { id: 2, name: "Paris ", location: "Paris, Fransa", price: "$320", image: booking2 },
  { id: 3, name: "NY Modern Loft", location: "New York, USA", price: "$450", image: booking3 },
  { id: 4, name: "NY Modern Loft", location: "New York, USA", price: "$450", image: booking4 },
  { id: 5, name: "NY Modern Loft", location: "New York, USA", price: "$450", image: booking5 },
  { id: 6, name: "NY Modern Loft", location: "New York, USA", price: "$450", image: booking6 },
  { id: 7, name: "NY Modern Loft", location: "New York, USA", price: "$450", image: booking7 },
  { id: 8, name: "NY Modern Loft", location: "New York, USA", price: "$450", image: booking8 },
  { id: 9, name: "NY Modern Loft", location: "New York, USA", price: "$450", image: booking9 },
  { id: 10, name: "NY Modern Loft", location: "New York, USA", price: "$450", image: booking10 }
  
];

function Booking() {
  return (
    <>
      <div className="section-banner w-100">
        <div className="container">
          <div className="section-banner-content">
            <h2>booking</h2>
            <ul>
              <li><Link to='/'>home</Link></li>
              <li><i className="bi bi-chevron-right mx-2"></i></li>
              <li>booking</li>
            </ul>
          </div>
        </div>
      </div>

      <section className="py-5">
        <div className="container">
          <div className="section-title text-center mb-5">
            <h2>Popular booking</h2>
           
          </div>

          <div className="row g-4">
            {hostData.map(host => (
              <div className="col-lg-4 col-md-6" key={host.id}>
                <Link to={`/host/${host.id}`} className="text-decoration-none">
                  <div className="host-card h-100 position-relative overflow-hidden rounded-4 shadow-lg">
                    <img 
                      src={host.image} 
                      className="card-img-top w-100" 
                      style={{height: '300px', objectFit: 'cover'}}
                      alt={host.name} 
                    />
                    <div className="host-overlay position-absolute bottom-0 start-0 end-0 p-4 text-white">
                      <div style={{background: 'rgba(0,0,0,0.7)', padding: '20px', borderRadius: '15px'}}>
                        <h3 className="fw-bold mb-2">{host.name}</h3>
                        <p className="mb-3">{host.location}</p>
                        <span className="badge bg-primary fs-6 fw-bold">{host.price}/night</span>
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

export default Booking;
