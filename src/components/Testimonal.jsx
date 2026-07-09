import React from 'react'
import Title from './Title'
import { testimonials } from "../assets/assets"
import StarRatings from './StarRatings' // Ensure this matches your renamed file

const Testimonial = () => {
  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 py-20'>
        <Title 
          title='What Our Guests Say' 
          subTitle="Discover why discerning travelers choose QuickStay for their luxury accommodations around the world."
        />
        
        {/* Added justify-center to center the cards */}
        <div className="flex flex-wrap  gap-8 mt-16">
            {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 max-w-sm">
                    <div className="flex items-center gap-4">
                        <img className="w-14 h-14 rounded-full object-cover" src={testimonial.image} alt={testimonial.name} />
                        <div>
                            <p className="font-playfair text-xl font-semibold">{testimonial.name}</p>
                            <p className="text-sm text-gray-500">{testimonial.address}</p>
                        </div>
                    </div>
                    
                    <div className="mt-4">
                        {/* Pass the rating prop here */}
                        <StarRatings rating={testimonial.rating} />
                    </div>
                    
                    <p className="text-gray-600 mt-4 italic leading-relaxed">"{testimonial.review}"</p>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Testimonial