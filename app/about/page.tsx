import Link from 'next/link'

export const metadata = {
  title: 'About - Next.js Blog',
  description: 'Learn more about our Next.js blog and what we do.',
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About Us</h1>
          <p className="text-xl text-gray-600">
            Welcome to our corner of the web development world
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              We're passionate about sharing knowledge and helping developers build amazing web applications.
              Our blog focuses on modern web development technologies, best practices, and practical tutorials
              that you can apply to your projects right away.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">What We Cover</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Frontend Development</h3>
                <p className="text-gray-600 text-sm">
                  React, Next.js, TypeScript, and modern CSS frameworks
                </p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Best Practices</h3>
                <p className="text-gray-600 text-sm">
                  Code quality, testing, performance optimization, and accessibility
                </p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Tools & Workflows</h3>
                <p className="text-gray-600 text-sm">
                  Developer experience, build tools, and productivity tips
                </p>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Industry Trends</h3>
                <p className="text-gray-600 text-sm">
                  Latest technologies, frameworks, and development methodologies
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Team</h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              We're a team of experienced developers who believe in the power of sharing knowledge.
              Each of our writers brings years of industry experience and a passion for teaching others.
              We strive to create content that's both technically accurate and easy to understand.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">Why Next.js?</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              This blog is built with Next.js 14 using the App Router, demonstrating the power and
              flexibility of modern React development. We chose Next.js because it provides:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
              <li>Excellent developer experience with hot reloading and TypeScript support</li>
              <li>Built-in performance optimizations</li>
              <li>Flexible rendering options (SSG, SSR, CSR)</li>
              <li>Easy deployment and scaling</li>
              <li>Strong ecosystem and community support</li>
            </ul>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
            <div className="text-gray-600">Articles Published</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">10K+</div>
            <div className="text-gray-600">Monthly Readers</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">5+</div>
            <div className="text-gray-600">Years Experience</div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-4">Get In Touch</h2>
          <p className="mb-6">
            Have questions, suggestions, or want to contribute? We'd love to hear from you!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:hello@nextjsblog.com"
              className="px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors font-medium"
            >
              Send us an Email
            </a>
            <Link
              href="/blog"
              className="px-6 py-3 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white hover:text-blue-600 transition-colors font-medium"
            >
              Read Our Blog
            </Link>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-12">
          <Link
            href="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
          >
            <svg
              className="mr-2 w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  )
}