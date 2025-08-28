import React from 'react';
import { Star, Quote, CheckCircle } from 'lucide-react';

export default function TestimonialCard({ testimonial }) {
  return (
    <div className="h-full bg-gradient-to-br from-white to-gray-50 border border-gray-200 hover:shadow-lg transition-shadow duration-200 flex flex-col rounded-xl">
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-1">
            {Array(testimonial.rating).fill(0).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <Quote className="w-8 h-8 text-emerald-200" />
        </div>
        
        <p className="text-gray-700 mb-6 leading-relaxed flex-grow">
          "{testimonial.comment}"
        </p>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-emerald-600 font-semibold">
                {testimonial.name.charAt(0)}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                {testimonial.verified && (
                  <CheckCircle className="w-4 h-4 text-green-500" title="Avis vérifié" />
                )}
              </div>
              <p className="text-sm text-gray-500">{testimonial.location}</p>
            </div>
          </div>
          <div className="text-right flex-shrink-0 ml-2">
            <p className="text-xs text-gray-400">{testimonial.date}</p>
            <p className="text-xs text-green-600 font-semibold">Avis vérifié</p>
          </div>
        </div>
      </div>
    </div>
  );
}