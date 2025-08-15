import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import fasilkomImage from "./assets/fasilkom.png"
import unsriImage from "./assets/unsri.jpeg"
import unsriLogo from "./assets/logo.webp"

const API_BASE_URL = 'http://localhost:8080/api';

const SriwijayaWebsite = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentArticle, setCurrentArticle] = useState(0);
  const [articles, setArticles] = useState([]);
  const [events, setEvents] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch articles
        const articlesResponse = await fetch(`${API_BASE_URL}/articles`);
        const articlesData = await articlesResponse.json();
        
        // Fetch events
        const eventsResponse = await fetch(`${API_BASE_URL}/events`);
        const eventsData = await eventsResponse.json();
        
        // Fetch programs
        const programsResponse = await fetch(`${API_BASE_URL}/programs`);
        const programsData = await programsResponse.json();
        
        if (articlesData.status === 'success') {
          setArticles(articlesData.data);
        }
        
        if (eventsData.status === 'success') {
          setEvents(eventsData.data);
        }
        
        if (programsData.status === 'success') {
          setPrograms(programsData.data);
        }
        
        setLoading(false);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Failed to load data. Please make sure the backend server is running.');
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const slides = [
    {
      image: fasilkomImage,
      title: 'Faculty Of Computer Science',
      subtitle: 'Sriwijaya University',
      buttons: ['Learn More', 'View All Programs']
    },
    {
      image: unsriImage,
      title: 'Innovating The Future',
      subtitle: 'With Technology',
      buttons: ['Our Vision', 'See Programs']
    }
  ];

  // Auto slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextArticle = () => {
    setCurrentArticle((prev) => (prev + 1) % articles.length);
  };

  const prevArticle = () => {
    setCurrentArticle((prev) => (prev - 1 + articles.length) % articles.length);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="flex items-center justify-between px-5 py-3">
          <div className="flex items-center font-bold text-gray-800">
            <div className="w-16 h-16 rounded-full flex items-center justify-center">
              <img src={unsriLogo} alt="Logo Unsri" />
            </div>
            <span>Sriwijaya University</span>
          </div>
          
          <nav className="hidden md:flex space-x-0">
            {['Home', 'Profile', 'Program Studi & Unit', 'Dosen & Pegawai', 'PPID', 'ZI', 'E-PPT'].map((item) => (
              <a
                key={item}
                href="#"
                className="px-5 py-6 text-gray-700 font-medium hover:bg-gray-200 transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex">
            <input
              type="text"
              placeholder="Search here"
              className="px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 rounded-r-md transition-colors">
              <Search size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Slider */}
      <section className="relative h-96 overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out ${
              index === currentSlide ? 'translate-x-0' : 'translate-x-full'
            }`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-black opacity-40"></div>
            <div className="relative h-full flex items-center">
              <div className="ml-24 text-white">
                <h1 className="text-4xl font-bold mb-2">{slide.title}</h1>
                <h2 className="text-2xl mb-32 text-gray-200">{slide.subtitle}</h2>
                <div className="space-x-4">
                  <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded transition-colors">
                    {slide.buttons[0]}
                  </button>
                  <button className="bg-white hover:bg-gray-100 text-gray-800 px-6 py-3 rounded transition-colors">
                    {slide.buttons[1]}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slider Controls */}
        <div className="absolute inset-y-0 left-0 flex items-center">
          <button
            onClick={prevSlide}
            className="ml-4 bg-black bg-opacity-50 hover:bg-opacity-80 text-white p-2 rounded transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
        </div>
        <div className="absolute inset-y-0 right-0 flex items-center">
          <button
            onClick={nextSlide}
            className="mr-4 bg-black bg-opacity-50 hover:bg-opacity-80 text-white p-2 rounded transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </section>

      {/* Events */}
      <section className="bg-yellow-400 py-4">
        <div className="flex flex-wrap justify-center gap-6 px-4">
          {events.map((event, index) => (
            <div key={event.id || index} className="flex items-center max-w-sm">
              <div className="w-16 h-16 bg-white rounded-full flex flex-col items-center justify-center mr-4 flex-shrink-0">
                <span className="text-xs text-gray-500">{event.day}</span>
                <span className="text-xl font-bold text-black">{event.date}</span>
              </div>
              <div className="text-sm text-black leading-tight">
                {event.description}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Articles */}
      <section className="bg-white m-5 rounded-lg overflow-hidden shadow-sm">
        <div className="flex">
          <div className="flex-1 p-6 border-r border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800">Most recent articles</h2>
          </div>
          <div className="flex-2 p-6 relative">
            <div className="mb-4">
              <div className="opacity-100 transform translate-x-0 transition-all duration-500">
                <div className="mb-3">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {articles[currentArticle]?.title || 'Loading...'}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {articles[currentArticle]?.content || 'Loading article content...'}
                  </p>
                </div>
                {articles[currentArticle]?.created_at && (
                  <p className="text-xs text-gray-500 mt-2">
                    Published: {new Date(articles[currentArticle].created_at).toLocaleDateString('id-ID', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                )}
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={prevArticle}
                disabled={articles.length === 0}
                className="bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-300 text-white px-3 py-1 rounded transition-colors"
              >
                &#8249;
              </button>
              <button
                onClick={nextArticle}
                disabled={articles.length === 0}
                className="bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-300 text-white px-3 py-1 rounded transition-colors"
              >
                &#8250;
              </button>
              <span className="text-sm text-gray-500 self-center ml-2">
                {articles.length > 0 ? `${currentArticle + 1} of ${articles.length}` : '0 articles'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-600 text-white">
        <div className="max-w-7xl mx-auto px-10 py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-24">
            {/* Address Column */}
            <div>
              <h5 className="text-lg font-bold mb-2">Kampus Utama</h5>
              <p className="text-gray-200 text-sm leading-relaxed mb-1">
                Jl. Palembang – Prabumulih KM.32 Kabupaten Ogan Ilir, Sumatera Selatan, Indonesia
              </p>
              <p className="text-gray-200 text-sm">Telp. (0711) 379249</p>

              <h5 className="text-lg font-bold mt-5 mb-2">Kampus Palembang</h5>
              <p className="text-gray-200 text-sm leading-relaxed mb-1">
                Jl. Srijaya Negara Bukit Besar Palembang 30139
              </p>
              <p className="text-gray-200 text-sm">Telp. (0711) 379249</p>
            </div>

            {/* Contact Column */}
            <div>
              <p className="mb-4">
                <strong>Email</strong><br />
                <a href="mailto:humas@ilkom.unsri.ac.id" className="text-white underline hover:no-underline">
                  humas@ilkom.unsri.ac.id
                </a>
              </p>
              <p>
                <strong>Instagram dan Facebook</strong><br />
                Humas Fasilkom Unsri
              </p>
            </div>

            {/* CTA Buttons Column */}
            <div className="flex flex-col space-y-3 lg:items-end">
              {programs.map((program) => (
                <a 
                  key={program.id} 
                  href="#" 
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-3 rounded text-sm font-medium transition-all transform hover:-translate-y-0.5 hover:shadow-lg inline-block text-center"
                  title={program.description}
                >
                  {program.code} | {program.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SriwijayaWebsite;