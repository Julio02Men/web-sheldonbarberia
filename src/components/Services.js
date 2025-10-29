import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Sparkles, Brush, Crown, Clock, DollarSign } from 'lucide-react';

const Services = ({ onNavigate }) => {
  const services = [
    {
      icon: Scissors,
      title: 'Corte Clásico',
      description: 'Corte tradicional con técnicas profesionales y acabado perfecto.',
      price: 'Q 85',
      duration: '45 min',
      features: ['Lavado incluido', 'Peinado', 'Consulta de estilo']
    },
    {
      icon: Scissors,
      title: 'Corte Premium',
      description: 'Experiencia completa con corte personalizado y tratamientos especiales.',
      price: 'Q 135',
      duration: '60 min',
      features: ['Lavado premium', 'Masaje capilar', 'Peinado', 'Tratamiento capilar']
    },
    {
      icon: Scissors,
      title: 'Barba & Bigote',
      description: 'Arreglo profesional de barba y bigote con productos premium.',
      price: 'Q 40',
      duration: '25 min',
      features: ['Recorte preciso', 'Perfilado', 'Aceites naturales']
    },
    {
      icon: Scissors,
      title: 'Paquete Completo',
      description: 'La experiencia completa: corte, barba y tratamientos especiales.',
      price: 'Q 160',
      duration: '90 min',
      features: ['Corte premium', 'Arreglo de barba', 'Masaje', 'Tratamientos']
    }
  ];

  return (
    <div className="py-20 bg-gradient-to-br from-black via-gray-900 to-black text-white">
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
            <Scissors className="w-4 h-4 text-blue-400" />
            <span className="text-blue-400 text-sm font-medium">Nuestros Servicios</span>
          </motion.div>

          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Servicios
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-red-500">
              Profesionales
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ofrecemos una amplia gama de servicios de barbería con la más alta calidad y atención al detalle.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-700 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <motion.div
                className="w-16 h-16 bg-gradient-to-br from-blue-500 to-red-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <service.icon className="w-8 h-8 text-white" />
              </motion.div>

              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>

              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-green-400">{service.price}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-400 font-medium">{service.duration}</span>
                </div>
              </div>

              <div className="space-y-2 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>

              <motion.button
                className="w-full bg-gradient-to-r from-blue-500 to-red-500 text-white font-semibold py-3 rounded-lg hover:from-blue-600 hover:to-red-600 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Reservar Ahora
              </motion.button>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-black to-gray-900 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">¿Necesitas algo personalizado?</h3>
            <p className="text-gray-300 mb-6">
              Contáctanos para servicios especiales y paquetes personalizados según tus necesidades.
            </p>
            <motion.button
              onClick={() => onNavigate('contact')}
              className="px-8 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contactar Ahora
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;