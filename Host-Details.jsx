import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

function HostDetails() {
    const { id } = useParams();


    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [currentImage, setCurrentImage] = useState(0);

    const houses = {


        1: {
            name: "Roma",
            location: "Roma",
            images: ["https://i.pinimg.com/736x/51/64/c7/5164c7fd3431588ed5fba017e7b6a764.jpg", "https://i.pinimg.com/736x/32/52/6e/32526e6abae3136264a4cb8ffe5c4f00.jpg", "https://i.pinimg.com/736x/52/13/f7/5213f713d59f4ea6a3f9913dc8cf02db.jpg"],
            description: "Oceanfront luxury villa with private pool. South Beach 5 min.",
            amenities: ["Private Pool", "WiFi", "Ocean View", "Gym", "Hot Tub", "BBQ"],
            owner: "Jessica Miller",
            rating: 4.9,
            reviews: 342
        },

        2: {
            name: "paris",
            location: "paris,France",
            images: ["https://i.pinimg.com/736x/8f/5c/f3/8f5cf38e48a3ff23a36315d397af4331.jpg", "https://i.pinimg.com/736x/05/83/35/058335a9635a8f8f8439467d896bdafe.jpg", "https://i.pinimg.com/736x/b2/76/7e/b2767ee7ecb27d72d35eedbcbd94cd10.jpg"],
            description: "Rooftop views of Hollywood Hills. Walk to Sunset Strip.",
            amenities: ["Rooftop Pool", "WiFi", "Gym", "Valet Parking", "Netflix"],
            owner: "Ryan Thompson",
            rating: 4.8,
            reviews: 289
        },

        3: {
            name: "NYC Skyline Apartment",
            location: "New York City, NY, USA",
            images: ["https://picsum.photos/800/500?random=63", "https://picsum.photos/800/500?random=73", "https://i.pinimg.com/736x/8f/cf/bc/8fcfbcee5c3b250b70701b6f72820b84.jpg"],
            description: "Central Park & Empire State views. Luxury doorman building.",
            amenities: ["Skyline View", "WiFi", "Doorman", "Gym", "Laundry"],
            owner: "Sarah Johnson",
            rating: 4.7,
            reviews: 456
        },

        4: {
            name: "Las Vegas Strip Suite",
            location: "Las Vegas, Nevada, USA",
            images: ["https://i.pinimg.com/1200x/55/80/3e/55803e3c3a635adb535b900d2b1140cd.jpg", "https://i.pinimg.com/736x/c4/46/f7/c446f7dc6c3fb940102bee3fd3aed0d2.jpg", "https://i.pinimg.com/1200x/f3/ce/5e/f3ce5ea8cc371db1bfd19e370f015cff.jpg"],
            description: "Direct Strip views from 30th floor.",
            amenities: ["Strip View", "WiFi", "Pool"],
            owner: "Mike Davis",
            rating: 4.6,
            reviews: 567
        },

        5: {
            name: "Austin Downtown Loft",
            location: "Austin, Texas, USA",
            images: ["https://picsum.photos/800/500?random=65", "https://picsum.photos/800/500?random=75", "https://picsum.photos/800/500?random=85"],
            description: "Live music district. Walk to 6th Street bars.",
            amenities: ["WiFi", "Rooftop", "Gym", "Pet Friendly", "Parking"],
            owner: "Emily Carter",
            rating: 4.8,
            reviews: 234
        },

        6: {
            name: "San Francisco Bay View",
            location: "San Francisco, California, USA",
            images: ["https://picsum.photos/800/500?random=66", "https://picsum.photos/800/500?random=76", "https://picsum.photos/800/500?random=86"],
            description: "Golden Gate Bridge views. Tech hub location.",
            amenities: ["Bay View", "WiFi", "Gym", "EV Charging", "Bike"],
            owner: "David Lee",
            rating: 4.9,
            reviews: 178
        },

        7: {
            name: "Chicago Lakefront Condo",
            location: "Chicago, Illinois, USA",
            images: ["https://picsum.photos/800/500?random=67", "https://picsum.photos/800/500?random=77", "https://picsum.photos/800/500?random=87"],
            description: "Lake Michigan views. Millennium Park 10 min.",
            amenities: ["Lake View", "WiFi", "Gym", "Doorman", "Laundry"],
            owner: "Lisa Brown",
            rating: 4.7,
            reviews: 321
        },

        8: {
            name: "Nashville Music Row",
            location: "Nashville, Tennessee, USA",
            images: ["https://picsum.photos/800/500?random=68", "https://picsum.photos/800/500?random=78", "https://picsum.photos/800/500?random=88"],
            description: "Walk to honky tonks & live music venues.",
            amenities: ["WiFi", "Rooftop", "Parking", "Pet Friendly"],
            owner: "Jake Wilson",
            rating: 4.8,
            reviews: 198
        },

        9: {
            name: "Seattle Space Needle View",
            location: "Seattle, Washington, USA",
            images: ["https://picsum.photos/800/500?random=69", "https://picsum.photos/800/500?random=79", "https://picsum.photos/800/500?random=89"],
            description: "Iconic city skyline views. Tech & coffee hub.",
            amenities: ["City View", "WiFi", "Gym", "EV Charger"],
            owner: "Anna Kim",
            rating: 4.9,
            reviews: 276
        },

        10: {
            name: "Denver Mountain Chalet",
            location: "Denver, Colorado, USA",
            images: ["https://i.pinimg.com/736x/98/1e/dc/981edcbfa29a6156e1ddadfed0d2b3e6.jpg", "https://i.pinimg.com/736x/3c/2f/b5/3c2fb532a095465be4173bdae5509f70.jpg", "https://i.pinimg.com/1200x/55/79/00/55790044d7f3a5c88421a7d4c673c937.jpg"],
            description: "Rocky Mountain views. Ski resorts nearby.",
            amenities: ["Mountain View", "Hot Tub", "WiFi", "Fireplace", "Parking"],
            owner: "Tom Anderson",
            rating: 4.8,
            reviews: 415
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
                    to="/host"
                    style={{ color: '#007bff', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.1rem' }}
                >
                    ← home
                </Link>

                <div style={{ display: 'flex', gap: '30px', marginTop: '40px' }}>

                    {/*photo+ */}
                    <div style={{ flex: 2 }}>

                        
                        <div style={{ marginBottom: '20px', borderRadius: '15px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}>
                            <img
                                src={house.images[currentImage]}
                                style={{ width: '100%', height: '450px', objectFit: 'cover' }}
                                alt={house.name}
                            />
                        </div>

                        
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

                        {/*Genel Bilgi */}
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

                        {/* info */}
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

                        {/* rate */}
                        <div style={{
                            background: 'white',
                            padding: '30px',
                            borderRadius: '15px',
                            marginTop: '20px',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                        }}>
                            <h3 style={{ marginBottom: '25px' }}>rating your host</h3>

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
                                        thank you for the rating
                                    </p>
                                )}
                            </div>

                            <div style={{ textAlign: 'center', paddingTop: '20px', borderTop: '1px solid #eee' }}>
                                <h4 style={{ color: '#007bff', marginBottom: '10px' }}>
                                    rate: {house.rating}/5
                                </h4>
                                <div style={{ fontSize: '1.5rem' }}>
                                    {[...Array(5)].map((_, i) => (
                                        <i key={i} className={`bi bi-star-fill ${i < house.rating ? 'text-warning' : 'text-gray-300'} mx-1`} />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Booking */}
                    <div style={{
                        position: 'sticky',
                        top: '20px',
                        background: 'white',
                        padding: '30px',
                        borderRadius: '15px',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                        height: 'fit-content',
                    }}>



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
                                    <p style={{ margin: 0, opacity: 0.9 }}>{nights} gece</p>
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
                                onClick={() => alert('Reserved! ')}
                            >
                                {nights > 0 ? `ŞİMDİ REZERVE ET ($${total.toLocaleString()})` : 'select date'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
        
    );
}

export default HostDetails;
