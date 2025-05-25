
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Compliance Officer",
    company: "HDFC Bank",
    content: "Legal Lens has transformed our KYC process. The accuracy is incredible and the speed helps us serve customers faster.",
    rating: 5,
    initials: "PS",
  },
  {
    name: "Rajesh Kumar",
    role: "IT Director",
    company: "Government of Maharashtra",
    content: "The security features and compliance standards make this perfect for government use. Highly recommended.",
    rating: 5,
    initials: "RK",
  },
  {
    name: "Sarah Chen",
    role: "Product Manager",
    company: "Paytm",
    content: "Integration was seamless and the API documentation is excellent. Our verification time dropped by 80%.",
    rating: 5,
    initials: "SC",
  },
];

const Testimonials = () => {
  return (
    <div className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center animate-fade-in">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See what our customers say about their experience with Legal Lens
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={testimonial.name}
              className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-1 animate-fade-in"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center">
                  <Avatar className="mr-4 group-hover:scale-110 transition-transform duration-300">
                    <AvatarFallback className="bg-legal-100 text-legal-700 font-semibold">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
