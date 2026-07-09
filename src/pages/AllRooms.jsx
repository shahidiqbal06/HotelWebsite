import React from 'react'
import { assets, facilityIcons, roomsDummyData } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import StarRatings from '../components/StarRatings';

const AllRooms = () => {
    const navigate = useNavigate();
    
    return (
        <div className='flex flex-col-reverse lg:flex-row items-start justify-between gap-12 pt-28 md:pt-35 px-4 md:px-16 lg:px-24 xl:px-32'>
            {/* Rooms List */}
            <div className='w-full lg:w-3/4'>
                <div className='flex flex-col items-start text-left mb-10'>
                    <h1 className='font-playfair text-4xl md:text-[40px]'>Hotel Rooms</h1>
                    <p className='text-sm md:text-base text-gray-500/90 mt-2 max-w-lg'>
                        Take advantage of our limited-time offers and special packages to enhance your stay and create unforgettable memories.
                    </p>
                </div>

                {roomsDummyData.map((room) => (
                    <div key={room._id} className="flex flex-col md:flex-row items-start py-10 gap-6 border-b border-gray-300 last:pb-30 last:border-0">
                        <img 
                            onClick={() => { navigate(`/rooms/${room._id}`); window.scrollTo(0, 0); }} 
                            src={room.images?.[0]} 
                            alt='hotel-img' 
                            title='View Room Details' 
                            className='max-h-65 md:w-1/2 rounded-xl shadow-lg object-cover cursor-pointer'
                        />
                        <div className='md:w-1/2 flex flex-col gap-2'>
                            <p className='text-gray-500'>{room.hotel.city}</p>
                            <p 
                                onClick={() => { navigate(`/rooms/${room._id}`); window.scrollTo(0, 0); }} 
                                className='text-gray-800 text-3xl font-playfair cursor-pointer'
                            >
                                {room.hotel.name}
                            </p>
                            <div className='flex items-center'>
                                <StarRatings />
                                <p className='ml-2'>200+ reviews</p>
                            </div>
                            <div className='flex items-center gap-1'>
                                <img src={assets.locationIcon} alt="location-icon" className='w-4 h-4' />
                                <span>{room.hotel.address}</span>
                            </div>
                            <div className='flex flex-wrap items-center mt-3 mb-6 gap-4'>
                                {room.amenities.map((item, index) => (
                                    <div key={index} className='flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F5F5FF]'>
                                        <img src={facilityIcons[item]} alt={item} className='w-5 h-5'/>
                                        <p className='text-xs'>{item}</p>
                                    </div>
                                ))}
                            </div>
                            <p className='text-xl font-medium text-gray-700'>${room.pricePerNight}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Filters Sidebar */}
            <div className="w-full lg:w-1/4 p-6 border border-gray-200 rounded-xl h-[calc(100vh-140px)] sticky top-28 overflow-y-auto">
                <h2 className="text-xl font-medium mb-6 font-playfair">Filters</h2>

                {/* Sort By */}
                <div className="mb-8">
                    <label className="font-medium block mb-3">Sort By</label>
                    <select className="w-full p-2 border border-gray-300 rounded cursor-pointer outline-none focus:border-black">
                        <option value="popular">Popularity</option>
                        <option value="low-high">Price: Low to High</option>
                        <option value="high-low">Price: High to Low</option>
                        <option value="newest">Newest First</option>
                    </select>
                </div>

                {/* Popular Filters */}
                <div className="mb-8">
                    <p className="font-medium mb-3">Popular Filters</p>
                    <div className="flex flex-col gap-2">
                        {['Single Bed', 'Family Suite', 'Double Bed', 'Luxury Room'].map((filter) => (
                            <label key={filter} className="flex items-center gap-2 cursor-pointer text-gray-600 hover:text-black">
                                <input type="checkbox" className="w-4 h-4 accent-black" />
                                {filter}
                            </label>
                        ))}
                    </div>
                </div>

                {/* Price Range */}
                <div className="mb-8">
                    <p className="font-medium mb-3">Price Range</p>
                    <div className="flex flex-col gap-2">
                        {['$0 - $200', '$200 - $500', '$500+'].map((range) => (
                            <label key={range} className="flex items-center gap-2 cursor-pointer text-gray-600 hover:text-black">
                                <input type="checkbox" className="w-4 h-4 accent-black" />
                                {range}
                            </label>
                        ))}
                    </div>
                </div>

                {/* Amenities */}
                <div>
                    <p className="font-medium mb-3">Amenities</p>
                    <div className="flex flex-col gap-2">
                        {['Wi-Fi', 'Pool', 'Breakfast Included', 'Parking', 'Gym', 'Spa'].map((amenity) => (
                            <label key={amenity} className="flex items-center gap-2 cursor-pointer text-gray-600 hover:text-black">
                                <input type="checkbox" className="w-4 h-4 accent-black" />
                                {amenity}
                            </label>
                        ))}
                    </div>
                </div>

                <button className="w-full mt-8 bg-gray-900 text-white py-2.5 rounded hover:bg-black transition-all">
                    Apply Filters
                </button>
            </div>
        </div>
    )
}

export default AllRooms