import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const galleryImages = [
    {
      id: 1,
      title: 'Corte Clásico Moderno',
      category: 'Cortes',
      description: 'Estilo clásico con un toque contemporáneo',
      src: '/Pelo/corte1.jpg',
    },
    {
      id: 2,
      title: 'Fade Profesional',
      category: 'Cortes',
      description: 'Degradado perfecto con técnica profesional',
      src: '/Pelo/corte2.webp',
    },
    {
      id: 3,
      title: 'Barba Estilizada',
      category: 'Barbas',
      description: 'Arreglo de barba con líneas precisas',
      src: '/Pelo/corte3.webp',
    },
    {
      id: 4,
      title: 'Corte Ejecutivo',
      category: 'Cortes',
      description: 'Estilo elegante para profesionales',
      src: '/Pelo/corte4.jpg',
    },
    {
      id: 5,
      title: 'Estilo Vintage',
      category: 'Cortes',
      description: 'Inspirado en los clásicos de los años 50',
      src: '/Pelo/corte5.jpg',
    },
    {
      id: 6,
      title: 'Barba Completa',
      category: 'Barbas',
      description: 'Mantenimiento completo de barba larga',
      src: '/Pelo/corte6.jpg',
    },
    {
      id: 7,
      title: 'Corte Texturizado',
      category: 'Cortes',
      description: 'Técnicas modernas de texturización',
      src: '/Pelo/corte7.png',
    },
    {
      id: 8,
      title: 'Bigote Clásico',
      category: 'Barbas',
      description: 'Estilo tradicional de bigote',
      src: '/Pelo/corte8.webp',
    }
  ];

  const categories = ['Todos', 'Cortes', 'Barbas'];
  const [activeCategory, setActiveCategory] = useState('Todos');

  const filteredImages = activeCategory === 'Todos' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const openModal = (image, index) => {
    setSelectedImage(image);
    setCurrentIndex(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const nextIndex = (currentIndex + 1) % filteredImages.length;
    setCurrentIndex(nextIndex);
    setSelectedImage(filteredImages[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    setCurrentIndex(prevIndex);
    setSelectedImage(filteredImages[prevIndex]);
  };

  return (
    <div className="py-20 bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Camera className="w-4 h-4 text-blue-400" />
            <span className="text-blue-400 text-sm font-medium">Nuestro Trabajo</span>
          </motion.div>

          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Galería de
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-red-500">
              Trabajos
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Descubre algunos de nuestros mejores trabajos y encuentra la inspiración para tu próximo estilo.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="flex bg-white/10 backdrop-blur-sm rounded-2xl p-2 gap-2">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          layout
        >
          <AnimatePresence>
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                className="group cursor-pointer"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                onClick={() => openModal(image, index)}
                layout
              >
               <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-blue-500/20">
  {/* Imagen si existe; si no, el placeholder con cámara */}
  {image.src ? (
    <>
      {/* La imagen ocupa el contenedor */}
      <img
        src={image.src}
        alt={image.title}
        className="absolute inset-0 w-full h-full object-cover"
        onError={(e) => { e.currentTarget.style.display = 'none'; }} // fallback simple -- por si acaso se elimina 
      />
      {/* Mantener proporción cuadrada */}
      <div className="aspect-square" />
    </>
  ) : (
    <div className="aspect-square bg-gradient-to-br from-blue-500/20 to-red-500/20 flex items-center justify-center">
      <Camera className="w-16 h-16 text-blue-400 group-hover:scale-110 transition-transform duration-300" />
    </div>
  )}

  {/* Overlay al hover */}
  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
    <div className="text-center text-white p-4">
      <h3 className="text-lg font-bold mb-2">{image.title}</h3>
      <p className="text-sm text-gray-300">{image.description}</p>
    </div>
  </div>

  <div className="absolute top-4 left-4">
    <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
      {image.category}
    </span>
  </div>
</div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
            >
              <motion.div
                className="relative max-w-4xl w-full"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
  <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden border border-blue-500/20">
  {selectedImage?.src ? (
    <img
      src={selectedImage.src}
      alt={selectedImage.title}
      className="w-full h-auto object-contain max-h-[70vh] bg-black/40"
    />
  ) : (
    <div className="aspect-video bg-gradient-to-br from-blue-500/20 to-red-500/20 flex items-center justify-center">
      <Camera className="w-32 h-32 text-blue-400" />
    </div>
  )}

  <div className="p-6">
    <div className="flex items-center gap-3 mb-4">
      <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
        {selectedImage.category}
      </span>
      <h3 className="text-2xl font-bold text-white">{selectedImage.title}</h3>
    </div>
    <p className="text-gray-300 text-lg">{selectedImage.description}</p>
  </div>
</div>

                {/* Navigation Buttons */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-colors duration-200"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-colors duration-200"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                {/* Close Button */}
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors duration-200"
                >
                  <X className="w-6 h-6" />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Gallery;