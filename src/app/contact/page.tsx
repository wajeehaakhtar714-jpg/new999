const ContactPage = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-extrabold mb-6">
        🌺🌺🌺🌹 Contact Us 🌺🌺🌺🌹
      </h1>
      <div className="flex justify-center gap-4 overflow-x-auto px-4">
        <img
          src="/contact1.jpg"
          alt="contact 1.jpg"
          className="rounded-lg shadow-lg w-64 flex-shrink-0 
                     hover:scale-105 hover:shadow-2xl transition-transform duration-300"
        />
        <img
          src="/contact2.jpg"
          alt="contact 2.jpg"
          className="rounded-lg shadow-lg w-64 flex-shrink-0 
                     hover:scale-105 hover:shadow-2xl transition-transform duration-300"
        />
        <img
          src="/contact3.jpg"
          alt="contact3.jpg"
          className="rounded-lg shadow-lg w-64 flex-shrink-0 
                     hover:scale-105 hover:shadow-2xl transition-transform duration-300"
        />
        <img
          src="/contact4.jpg"
          alt="contact4.jpg"
          className="rounded-lg shadow-lg w-64 flex-shrink-0 
                     hover:scale-105 hover:shadow-2xl transition-transform duration-300"
        />
      </div>
    </div>
  )
}

export default ContactPage
