import React from 'react';
import { CheckCircle, Phone } from 'lucide-react';

export default function ServiceCard({ service }) {
  const handleBooking = () => {
    window.location.href = "tel:+3228444434";
  };

  return (
    <div className={`h-full border-2 ${service.color} hover:shadow-xl transition-shadow duration-200 flex flex-col bg-white rounded-xl`}>
      <div className="text-center pb-4 flex-shrink-0 p-6">
        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md">
          <service.icon className="w-8 h-8 text-emerald-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 px-2 mb-2">{service.title}</h3>
        <p className="text-base text-gray-600 px-2">{service.description}</p>
      </div>
      
      <div className="flex-1 flex flex-col justify-between p-6 pt-0">
        <div className="space-y-2 mb-6 flex-1">
          {service.features?.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span className="text-sm text-gray-700">{feature}</span>
            </div>
          ))}
        </div>
        
        <div className="pt-4 border-t border-gray-200 mt-auto">
          <div className="bg-emerald-100 text-emerald-800 mb-4 w-full text-center py-2 font-semibold text-sm rounded-md">
            {service.price}
          </div>
          
          <button 
            onClick={handleBooking}
            className="w-full bg-emerald-600 hover:bg-emerald-700 font-semibold py-3 text-base text-white rounded-lg transition-colors duration-200"
          >
            <Phone className="w-4 h-4 mr-2 inline-block" />
            Réserver ce service
          </button>
        </div>
      </div>
    </div>
  );
}