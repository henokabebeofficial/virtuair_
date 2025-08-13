import React from 'react'
import { testimonials } from '../Constants'

function Testimonials() {
  return (
    <div className='mt-20 tracking-wide'>
        <h1 className='text-3xl sm:text-5xl lg:text-6xl text-center my-10 lg:my-20'>What people are saying</h1>
        <div className="flex flex-wrap justify-center">
            {testimonials.map((testimonial,index) =>(
                <div key={index} className="w-full sm:w-2/3 lg:w-1/3 px-4 py-2">
                    <div className="bg-neutral border border-neutral-800 font-thin rounded-md text-md p-6">
                        <p>{testimonial.text}</p>
                        <div className="mt-8 flex items-start">
                            <img className='h-12 w-12 rounded-full border border-neutral-300 mr-6' src={testimonial.image} alt={testimonial.user} />
                            <div>
                                <h6>{testimonial.user}</h6>
                                <span className='text-sm italic text-neutral-400'>{testimonial.company}</span>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Testimonials