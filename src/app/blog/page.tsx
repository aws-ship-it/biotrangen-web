'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FiCalendar, FiUser, FiArrowRight, FiSearch } from 'react-icons/fi'

const BLOG_POSTS = [
  {
    id: 1,
    title: 'Beneficios del renting corporativo para PyMES en 2026',
    excerpt: 'Descubre cómo el renting vehicular puede optimizar los costos operativos de tu empresa, liberar capital y mejorar tu eficiencia fiscal con las nuevas regulaciones.',
    author: 'Juan Pérez',
    date: '2026-04-01',
    category: 'Corporativo',
    image: 'https://images.unsplash.com/photo-1554774853-719586f82d77?q=80&w=2670&auto=format&fit=crop', // Business meeting
  },
  {
    id: 2,
    title: 'Tendencias en movilidad sustentable',
    excerpt: 'Explorar las nuevas opciones de vehículos eléctricos e híbridos en nuestras flotillas y cómo pueden ayudar al medio ambiente.',
    author: 'María García',
    date: '2026-03-28',
    category: 'Sustentabilidad',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=2672&auto=format&fit=crop', // EV charging
  },
  {
    id: 3,
    title: 'Guía: Cómo elegir el plazo de renting ideal',
    excerpt: 'Te ayudamos a entender qué plazo de renting es el mejor según tu tipo de negocio y requerimientos de flujo de caja.',
    author: 'Carlos López',
    date: '2026-03-25',
    category: 'Tips',
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2670&auto=format&fit=crop', // Person driving
  },
  {
    id: 4,
    title: 'La evolución de la logística urbana',
    excerpt: 'Nuevos paradigmas en la distribución de última milla y el papel fundamental del renting flexible para adaptarse a la demanda.',
    author: 'Ana Martínez',
    date: '2026-03-15',
    category: 'Logística',
    image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?q=80&w=2670&auto=format&fit=crop', // Delivery van
  }
]

const CATEGORIES = ['Todos', 'Corporativo', 'Sustentabilidad', 'Tips', 'Logística']

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('Todos')
  
  const featuredPost = BLOG_POSTS[0]
  const recentPosts = BLOG_POSTS.slice(1).filter(post => activeCategory === 'Todos' || post.category === activeCategory)

  return (
    <div className="bg-zinc-50 min-h-screen">
      
      {/* Featured Post Hero */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-black">
        <div className="absolute inset-0">
          <img src={featuredPost.image} alt={featuredPost.title} className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
        </div>
        
        <div className="container-xl relative z-10 flex flex-col justify-end h-full min-h-[40vh]">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="px-3 py-1 bg-accent text-black text-xs font-bold uppercase tracking-wider rounded-full">
                Destacado
              </span>
              <span className="px-3 py-1 bg-white/10 text-white backdrop-blur-md text-xs font-bold uppercase tracking-wider rounded-full border border-white/20">
                {featuredPost.category}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              {featuredPost.title}
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 max-w-2xl font-light">
              {featuredPost.excerpt}
            </p>
            
            <div className="flex items-center justify-between border-t border-white/20 pt-6">
              <div className="flex items-center gap-6 text-gray-400 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white font-bold">
                    {featuredPost.author.charAt(0)}
                  </div>
                  <span>{featuredPost.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiCalendar />
                  {new Date(featuredPost.date).toLocaleDateString('es-AR', { year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
              </div>
              
              <Link href={`/blog/${featuredPost.id}`} className="hidden md:inline-flex items-center gap-2 text-white hover:text-accent transition-colors font-medium">
                Leer artículo completo
                <FiArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories & Search */}
      <section className="py-8 border-b border-gray-200 bg-white sticky top-[72px] z-20 shadow-sm">
        <div className="container-xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 overflow-x-auto w-full pb-2 md:pb-0 hide-scrollbar">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all ${
                  activeCategory === category 
                    ? 'bg-black text-white shadow-md' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          
          <div className="relative w-full md:w-auto">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Buscar artículos..." 
              className="w-full md:w-64 pl-10 pr-4 py-2.5 bg-gray-100 border-none rounded-full focus:ring-2 focus:ring-black focus:bg-white transition-all text-sm"
            />
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20">
        <div className="container-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentPosts.map((post) => (
              <article
                key={post.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
              >
                {/* Image */}
                <div className="w-full h-56 relative overflow-hidden bg-gray-200">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-black text-xs font-bold uppercase tracking-wider rounded-full shadow-sm">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col flex-grow">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-accent transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 mb-6 line-clamp-3 flex-grow">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-6 border-t border-gray-100 mt-auto">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <FiCalendar size={14} />
                      {new Date(post.date).toLocaleDateString('es-AR', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                    <Link href={`/blog/${post.id}`} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-900 group-hover:bg-accent group-hover:text-black transition-colors">
                      <FiArrowRight />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          
          {recentPosts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No se encontraron artículos en esta categoría.</p>
              <button 
                onClick={() => setActiveCategory('Todos')}
                className="mt-4 text-accent font-semibold hover:underline"
              >
                Ver todos los artículos
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Premium Newsletter CTA */}
      <section className="py-24 bg-black relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/10 blur-[100px] pointer-events-none"></div>
        <div className="container-xl relative z-10">
          <div className="bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="md:w-1/2 text-left">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                No te pierdas de nada.
              </h2>
              <p className="text-gray-400 text-lg">
                Únete a nuestra comunidad de líderes y recibe estrategias de movilidad corporativa, tendencias y ofertas exclusivas directamente en tu inbox.
              </p>
            </div>
            
            <div className="md:w-1/2 w-full">
              <form className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-grow">
                  <input
                    type="email"
                    placeholder="tu@empresa.com"
                    required
                    className="w-full bg-white/5 border border-white/20 text-white px-6 py-4 rounded-xl focus:outline-none focus:border-accent focus:bg-white/10 transition-all placeholder:text-gray-500"
                  />
                </div>
                <button type="submit" className="px-8 py-4 bg-accent hover:bg-accent/90 text-black font-bold rounded-xl transition-all hover:shadow-[0_0_20px_rgba(var(--accent),0.4)] whitespace-nowrap">
                  Suscribirse
                </button>
              </form>
              <p className="text-xs text-gray-500 mt-4">
                Al suscribirte aceptas nuestras políticas de privacidad. Cero spam, garantizado.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
