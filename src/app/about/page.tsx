const AboutPage = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-extrabold mb-6">
        🌺🌺🌺🌹 About Us 🌺🌺🌺🌹
      </h1>
      <div className="flex justify-center gap-4 overflow-x-auto px-4">
        <img
          src="/about1.jpg"
          alt="about1.jpg"
          className="rounded-lg shadow-lg w-64 flex-shrink-0 
                     hover:scale-105 hover:shadow-2xl transition-transform duration-300"
        />
        <img
          src="/about2.jpg"
          alt="about2.jpg"
          className="rounded-lg shadow-lg w-64 flex-shrink-0 
                     hover:scale-105 hover:shadow-2xl transition-transform duration-300"
        />
        <img
          src="/about3.jpg"
          alt="about3.jpg"
          className="rounded-lg shadow-lg w-64 flex-shrink-0 
                     hover:scale-105 hover:shadow-2xl transition-transform duration-300"
        />
        <img
          src="/about4.jpg"
          alt="about4.jpg"
          className="rounded-lg shadow-lg w-64 flex-shrink-0 
                     hover:scale-105 hover:shadow-2xl transition-transform duration-300"
        />
      </div>
      <p className="mt-4 max-w-xl mx-auto">
        This is a simple Next.js 15 website using TypeScript and Tailwind CSS.
      </p>
    </div>
  )
}

export default AboutPage
