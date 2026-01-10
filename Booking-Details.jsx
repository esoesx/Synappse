import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

function BookingDetails() {
  const { id } = useParams();


  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [currentImage, setCurrentImage] = useState(0);



  const houses = {
    1: {
      name: "Modern NYC Loft",
      location: "New York City, NY, USA",
      price: 450,
      images: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1578898784014-bdaeb650e086?w=800&h=500&fit=crop"
      ],
      description: "Spacious loft in Manhattan with skyline views. Fully furnished kitchen and king bed.",
      amenities: ["WiFi", "AC", "Full Kitchen", "Washer/Dryer", "Smart TV", "King Bed"],
      owner: "Sarah Johnson",
      rating: 4.8,
      reviews: 128
    },

    2: {
      name: "Beverly Hills Mansion",
      location: "Los Angeles, CA, USA",
      price: 850,
      images: [
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1600210492493-0946911123f7?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1618221195710-dd034151e414?w=800&h=500&fit=crop"
      ],
      description: "Luxury 5BR mansion with infinity pool. Walk to Rodeo Drive.",
      amenities: ["Infinity Pool", "Home Gym", "Chef Kitchen", "Home Theater", "Spa Bath"],
      owner: "Mike Davis",
      rating: 4.9,
      reviews: 256
    },

    3: {
      name: "Miami Beach Condo",
      location: "Miami Beach, FL, USA",
      price: 380,
      images: [
        "https://images.unsplash.com/photo-1558618047-3c8c76fdd9f8?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1611892440504-42a792e24d83?w=800&h=500&fit=crop"
      ],
      description: "Oceanfront condo with balcony. Direct beach access.",
      amenities: ["Ocean View", "Balcony", "WiFi", "Pool Access", "Gym"],
      owner: "Jessica Miller",
      rating: 4.7,
      reviews: 189
    },

    4: {
      name: "Chicago Lakefront Apartment",
      location: "Chicago, IL, USA",
      price: 320,
      images: [
        "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1558618047-3c8c76fdd9f8?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1618221195710-dd034151e414?w=800&h=500&fit=crop"
      ],
      description: "Lake Michigan views from every room. Fully equipped.",
      amenities: ["Lake Views", "WiFi", "Washer", "Dishwasher", "Gym"],
      owner: "Lisa Brown",
      rating: 4.8,
      reviews: 167
    },

    5: {
      name: "Austin Downtown Loft",
      location: "Austin, TX, USA",
      price: 290,
      images: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1558618047-3c8c76fdd9f8?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1578898784014-bdaeb650e086?w=800&h=500&fit=crop"
      ],
      description: "Exposed brick loft in the heart of downtown Austin.",
      amenities: ["WiFi", "Rooftop Access", "Gym", "Pet Friendly"],
      owner: "Emily Carter",
      rating: 4.6,
      reviews: 234
    },

    6: {
      name: "SF Bay View Penthouse",
      location: "San Francisco, CA, USA",
      price: 620,
      images: [
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1611892440504-42a792e24d83?w=800&h=500&fit=crop"
      ],
      description: "Golden Gate Bridge views. Tech exec favorite.",
      amenities: ["Bay Views", "WiFi", "Gym", "EV Charger", "Rooftop"],
      owner: "David Lee",
      rating: 4.9,
      reviews: 198
    },

    7: {
      name: "Nashville Music Studio",
      location: "Nashville, TN, USA",
      price: 260,
      images: [
        "https://images.unsplash.com/photo-1578601541209-444abc892dda?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1600210492493-0946911123f7?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1618221195710-dd034151e414?w=800&h=500&fit=crop"
      ],
      description: "Music Row location. Walk to honky tonks.",
      amenities: ["WiFi", "Recording Studio", "Rooftop", "Parking"],
      owner: "Jake Wilson",
      rating: 4.7,
      reviews: 145
    },

    8: {
      name: "Seattle Skyline Condo",
      location: "Seattle, WA, USA",
      price: 410,
      images: [
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1558618047-3c8c76fdd9f8?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=500&fit=crop"
      ],
      description: "Space Needle & Puget Sound views from balcony.",
      amenities: ["City Views", "WiFi", "Gym", "Balcony"],
      owner: "Anna Kim",
      rating: 4.8,
      reviews: 276
    },

    9: {
      name: "Denver Mountain Chalet",
      location: "Denver, CO, USA",
      price: 370,
      images: [
        "https://images.unsplash.com/photo-1571896349840-e26b311cc850?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1578898784014-bdaeb650e086?w=800&h=500&fit=crop"
      ],
      description: "Rustic chalet with hot tub. Ski resorts nearby.",
      amenities: ["Hot Tub", "Fireplace", "WiFi", "Mountain Views"],
      owner: "Tom Anderson",
      rating: 4.9,
      reviews: 415
    },

    10: {
      name: "Las Vegas Strip Suite",
      location: "Las Vegas, NV, USA",
      price: 480,
      images: [
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1600210492493-0946911123f7?w=800&h=500&fit=crop",
        "https://images.unsplash.com/photo-1618221195710-dd034151e414?w=800&h=500&fit=crop"
      ],
      description: "30th floor suite with Strip views. Casino access.",
      amenities: ["Strip Views", "WiFi", "Pool", "Spa", "Gym"],
      owner: "Ryan Thompson",
      rating: 4.6,
      reviews: 567
    }
  };



  const house = houses[id] || houses[1];
  const nights = checkIn && checkOut ? Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)) : 0;
  const total = house.price * nights;

  return (
    <div style={{ padding: '50px 0', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>

        {/* Header */}
        <Link
          to="/booking"
          style={{ color: '#007bff', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.1rem' }}
        >
          ← home
        </Link>

        <div style={{ display: 'flex', gap: '30px', marginTop: '40px' }}>

          {/* photo+ */}
          <div style={{ flex: 2 }}>

            {/* mainphoto*/}
            <div style={{ marginBottom: '20px', borderRadius: '15px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}>
              <img
                src={house.images[currentImage]}
                style={{ width: '100%', height: '450px', objectFit: 'cover' }}
                alt={house.name}
              />
            </div>

            {/* photos */}
            <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
              {house.images.map((img, index) => (
                <div
                  key={index}
                  style={{
                    flex: 1,
                    height: '80px',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    border: index === currentImage ? '3px solid #007bff' : '2px solid #eee',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}
                  onClick={() => setCurrentImage(index)}
                >
                  <img src={img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="" />
                </div>
              ))}
            </div>

            {/* bookingh info */}
            <div style={{
              background: 'white',
              padding: '30px',
              borderRadius: '15px',
              marginBottom: '20px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  background: '#007bff',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '1.4rem',
                  marginRight: '15px'
                }}>
                  {house.owner.charAt(0)}
                </div>
                <div>
                  <h4 style={{ margin: '0 0 5px 0' }}>{house.owner}</h4>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    {[...Array(5)].map((_, i) => (
                      <i
                        key={i}
                        className={`bi bi-star-fill ${i < house.rating ? 'text-warning' : 'text-gray-300'}`}
                        style={{ fontSize: '1rem', marginRight: '2px' }}
                      />
                    ))}
                    <span style={{ marginLeft: '8px', color: '#666' }}>({house.reviews} yorum)</span>
                  </div>
                </div>
              </div>

              <h1 style={{ fontSize: '2.5rem', marginBottom: '15px', color: '#333' }}>{house.name}</h1>
              <p style={{ fontSize: '1.2rem', color: '#666', lineHeight: '1.6', marginBottom: '30px' }}>
                {house.description}
              </p>
            </div>

            {/* plus */}
            <div style={{
              background: 'white',
              padding: '30px',
              borderRadius: '15px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{ marginBottom: '25px', color: '#333' }}>
                incluedes
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
                {house.amenities.map((amenity, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '15px',
                    background: '#f8f9fa',
                    borderRadius: '10px'
                  }}>
                    <i className="bi bi-check-circle-fill text-success" style={{ fontSize: '1.4rem', marginRight: '12px' }} />
                    <span style={{ fontWeight: '500' }}>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* reviews */}
            <div style={{
              background: 'white',
              padding: '30px',
              borderRadius: '15px',
              marginTop: '20px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{ marginBottom: '25px' }}>rate us</h3>

              <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <div style={{ fontSize: '3rem', marginBottom: '20px' }}>
                  {[1, 2, 3, 4, 5].map(star => (
                    <i
                      key={star}
                      className={`bi bi-star-fill mx-2 ${star <= (hover || rating) ? 'text-warning' : 'text-gray-300'}`}
                      style={{
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        transform: star <= hover ? 'scale(1.2)' : 'scale(1)'
                      }}
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHover(star)}
                      onMouseLeave={() => setHover(0)}
                      title={`${star} yıldız`}
                    />
                  ))}
                </div>
                <h2 style={{ color: rating ? '#007bff' : '#999', margin: '0' }}>
                  {rating || 0}/5 ⭐
                </h2>
                {rating > 0 && (
                  <p style={{ color: '#28a745', fontWeight: '500', marginTop: '10px' }}>

                  </p>
                )}
              </div>

              <div style={{ textAlign: 'center', paddingTop: '20px', borderTop: '1px solid #eee' }}>
                <h4 style={{ color: '#007bff', marginBottom: '10px' }}>
                  rating: {house.rating}/5
                </h4>
                <div style={{ fontSize: '1.5rem' }}>
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className={`bi bi-star-fill ${i < house.rating ? 'text-warning' : 'text-gray-300'} mx-1`} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* - Booking */}
          <div style={{ flex: 1 }}>
            <div style={{
              position: 'sticky',
              top: '20px',
              background: 'white',
              padding: '30px',
              borderRadius: '15px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              height: 'fit-content'
            }}>

              <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <h2 style={{ color: '#007bff', fontSize: '2.5rem', marginBottom: '5px' }}>
                  ${house.price}
                </h2>
                <p style={{ color: '#666', fontSize: '1.1rem' }}>/night</p>
              </div>

              <form>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px', fontSize: '1rem' }}>
                    entry date
                  </label>
                  <input
                    type="date"
                    style={{
                      width: '100%',
                      padding: '15px',
                      border: '2px solid #ddd',
                      borderRadius: '10px',
                      fontSize: '1rem'
                    }}
                    value={checkIn}
                    onChange={e => setCheckIn(e.target.value)}
                  />
                </div>

                <div style={{ marginBottom: '25px' }}>
                  <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px', fontSize: '1rem' }}>
                    release date
                  </label>
                  <input
                    type="date"
                    style={{
                      width: '100%',
                      padding: '15px',
                      border: '2px solid #ddd',
                      borderRadius: '10px',
                      fontSize: '1rem'
                    }}
                    value={checkOut}
                    onChange={e => setCheckOut(e.target.value)}
                  />
                </div>

                {nights > 0 && (
                  <div style={{
                    background: 'linear-gradient(135deg, #007bff, #0056b3)',
                    color: 'white',
                    padding: '20px',
                    borderRadius: '12px',
                    textAlign: 'center',
                    marginBottom: '25px',
                    boxShadow: '0 8px 25px rgba(0,123,255,0.3)'
                  }}>
                    <h3 style={{ margin: '0 0 5px 0', fontSize: '1.8rem' }}>
                      ${total.toLocaleString()}
                    </h3>
                    <p style={{ margin: 0, opacity: 0.9 }}>{nights} night</p>
                  </div>
                )}

                <button
                  type="button"
                  style={{
                    width: '100%',
                    padding: '18px',
                    background: nights > 0 ? '#28a745' : '#6c757d',
                    color: 'white',
                    border: 'none',
                    borderRadius: '12px',
                    fontSize: '1.3rem',
                    fontWeight: 'bold',
                    cursor: nights > 0 ? 'pointer' : 'not-allowed',
                    boxShadow: '0 8px 25px rgba(40,167,69,0.3)'
                  }}
                  disabled={nights === 0}
                  onClick={() => alert('Reserve! 🎉')}
                >
                  {nights > 0 ? `reserve ($${total.toLocaleString()})` : 'select date'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingDetails;
