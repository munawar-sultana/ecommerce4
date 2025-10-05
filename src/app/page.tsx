'use client'
import Image from 'next/image'

export default function HomePage() {
  return (
    <section className="text-center py-16 bg-gradient-to-b from-blue-50 to-white">
      {/* Heading */}
      <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-blue-700">
        Welcome to <span className="text-indigo-600">MyShop</span>
      </h2>

      {/* Description */}
      <p className="text-gray-700 max-w-2xl mx-auto text-lg leading-relaxed">
        Discover the best collection of stylish clothes for boys and girls — sizes from 0 to 36.
      </p>

      {/* Banner Image */}
      <div className="mt-8 flex justify-center">
        <Image
          src="/boys suit.jpg"       // 👈 ensure this image is in your /public folder
          alt="Shop Banner"
          width={350}                // 👈 adjust width to your liking (e.g. 250–400)
          height={250}
          className="rounded-2xl shadow-2xl object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* CTA Buttons */}
      <div className="mt-10 flex justify-center gap-4">
        <a
          href="/products"
          className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors"
        >
          Shop Now
        </a>
        <a
          href="/about"
          className="border border-blue-600 text-blue-600 px-6 py-2 rounded-full hover:bg-blue-600 hover:text-white transition-colors"
        >
          Learn More
        </a>
      </div>
    </section>
  )
}
