import { Award, Users, Target, Shield, Clock, CheckCircle } from 'lucide-react'

export default function About() {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About BuildRight</h1>
          <p className="text-gray-600 text-xl max-w-3xl mx-auto">Building excellence and trust since 1995. We are committed to delivering quality construction services that exceed expectations.</p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800" alt="Construction team" className="rounded-lg shadow-lg" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <p className="text-gray-600 mb-4">
              Founded in 1995, BuildRight Construction has grown from a small family business to one of the region's most trusted construction companies. Our journey began with a simple mission: to build quality structures that stand the test of time.
            </p>
            <p className="text-gray-600 mb-4">
              Over the past 28 years, we have completed over 500 projects ranging from residential homes to large commercial complexes. Our commitment to excellence, safety, and customer satisfaction has earned us numerous awards and the trust of our clients.
            </p>
            <p className="text-gray-600">
              Today, we continue to innovate and adapt to the changing needs of the construction industry while staying true to our core values of quality, integrity, and reliability.
            </p>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <Award className="w-16 h-16 text-orange-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Quality</h3>
              <p className="text-gray-600">We never compromise on quality and use only the best materials and practices.</p>
            </div>
            <div className="text-center p-6">
              <Shield className="w-16 h-16 text-orange-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Integrity</h3>
              <p className="text-gray-600">Honest and transparent communication in all our business dealings.</p>
            </div>
            <div className="text-center p-6">
              <Users className="w-16 h-16 text-orange-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Teamwork</h3>
              <p className="text-gray-600">Collaborative approach with clients, architects, and our skilled workforce.</p>
            </div>
            <div className="text-center p-6">
              <Target className="w-16 h-16 text-orange-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Innovation</h3>
              <p className="text-gray-600">Embracing new technologies and sustainable building practices.</p>
            </div>
            <div className="text-center p-6">
              <Clock className="w-16 h-16 text-orange-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Timeliness</h3>
              <p className="text-gray-600">Delivering projects on schedule without compromising quality.</p>
            </div>
            <div className="text-center p-6">
              <CheckCircle className="w-16 h-16 text-orange-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Safety</h3>
              <p className="text-gray-600">Prioritizing safety in every aspect of our construction operations.</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-orange-600 text-white rounded-lg p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Team</h2>
          <p className="text-orange-100 mb-6 max-w-2xl mx-auto">We're always looking for talented individuals to join our growing team of construction professionals.</p>
          <a href="/contact" className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition inline-block">View Open Positions</a>
        </div>
      </div>
    </div>
  )
}
