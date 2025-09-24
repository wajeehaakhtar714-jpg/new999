const HomePage = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-extrabold mb-6">
        🌺🌺🌺🌹 Welcome to Home Page 🌺🌺🌺🌹
      </h1>
      <div className="flex justify-center gap-4 overflow-x-auto px-4">
        <img
          src="/home1.jpg"
          alt="home1.jpg"
          className="rounded-lg shadow-lg w-64 flex-shrink-0 
                     hover:scale-105 hover:shadow-2xl transition-transform duration-300"
        />
        <img
          src="/home2.jpg"
          alt="home2.jpg"
          className="rounded-lg shadow-lg w-64 flex-shrink-0 
                     hover:scale-105 hover:shadow-2xl transition-transform duration-300"
        />
        <img
          src="/home3.jpg"
          alt="home3.jpg"
          className="rounded-lg shadow-lg w-64 flex-shrink-0 
                     hover:scale-105 hover:shadow-2xl transition-transform duration-300"
        />
        <img
          src="/home4.jpg"
          alt="home4.jpg"
          className="rounded-lg shadow-lg w-64 flex-shrink-0 
                     hover:scale-105 hover:shadow-2xl transition-transform duration-300"
        />
      </div>
    </div>
  )
}

export default HomePage

