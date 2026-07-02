import { Link } from 'react-router-dom'
import { Hammer, Building2, Users, Award, ArrowRight } from 'lucide-react'

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920")' }}>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Building Your Dreams</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">Quality construction services for residential and commercial projects</p>
          <div className="flex gap-4 justify-center">
            <Link to="/contact" className="bg-orange-600 hover:bg-orange-700 px-8 py-3 rounded-lg font-semibold transition">Get a Quote</Link>
            <Link to="/projects" className="border-2 border-white hover:bg-white hover:text-gray-900 px-8 py-3 rounded-lg font-semibold transition">View Projects</Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We offer comprehensive construction solutions tailored to your needs</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <Building2 className="w-12 h-12 text-orange-600 mb-4" />
              <h3 className="text-xl font-bold mb-3">Commercial Construction</h3>
              <p className="text-gray-600">Office buildings, retail spaces, and industrial facilities built to perfection.</p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <Hammer className="w-12 h-12 text-orange-600 mb-4" />
              <h3 className="text-xl font-bold mb-3">Residential Construction</h3>
              <p className="text-gray-600">Custom homes, renovations, and remodeling services for your dream living space.</p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <Users className="w-12 h-12 text-orange-600 mb-4" />
              <h3 className="text-xl font-bold mb-3">Project Management</h3>
              <p className="text-gray-600">End-to-end project management ensuring timely and budget-friendly delivery.</p>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link to="/services" className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold">
              View All Services <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <Award className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-4xl font-bold mb-2">28+</h3>
              <p className="text-orange-200">Years Experience</p>
            </div>
            <div>
              <Building2 className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-4xl font-bold mb-2">500+</h3>
              <p className="text-orange-200">Projects Completed</p>
            </div>
            <div>
              <Users className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-4xl font-bold mb-2">150+</h3>
              <p className="text-orange-200">Team Members</p>
            </div>
            <div>
              <Award className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-4xl font-bold mb-2">50+</h3>
              <p className="text-orange-200">Awards Won</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-gray-400 text-xl mb-8">Contact us today for a free consultation and quote</p>
          <Link to="/contact" className="bg-orange-600 hover:bg-orange-700 px-8 py-3 rounded-lg font-semibold transition inline-block">Contact Us Now</Link>
        </div>
      </section>
    </div>
  )
}
