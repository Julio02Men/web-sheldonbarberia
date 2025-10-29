import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, MapPin, Phone, Mail, Facebook, Instagram, Twitter, Heart } from 'lucide-react';

const Footer = ({ onNavigate }) => {
  const socialLinks = [
    { icon: Facebook, name: 'Facebook', url: 'https://www.facebook.com/' },
    { icon: Instagram, name: 'Instagram', url: 'https://www.instagram.com/' },
    { icon: Twitter, name: 'Twitter', url: 'https://x.com/' }
  ];

  const quickLinks = [
    { name: 'Inicio', page: 'home' },
    { name: 'Servicios', page: 'services' },
    { name: 'Galería', page: 'gallery' },
    { name: 'Contacto', page: 'contact' }
  ];

  const services = [
    'Corte Clásico',
    'Corte Premium',
    'Barba & Bigote',
    'Paquete Completo'
  ];

  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-red-600 rounded-lg">
                <Scissors className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">SHELDON</h3>
                <p className="text-xs text-blue-400 -mt-1">BARBER</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Dando todo en cada corte y sacando puntos en cada entrega.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-blue-400 hover:bg-gray-700 transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-bold mb-6 text-blue-400">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <motion.button
                    onClick={() => onNavigate(link.page)}
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-300 flex items-center gap-2"
                    whileHover={{ x: 5 }}
                  >
                    <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
                    {link.name}
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-bold mb-6 text-blue-400">Servicios</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <motion.button
                    onClick={() => onNavigate('services')}
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-300 cursor-pointer flex items-center gap-2"
                    whileHover={{ x: 5 }}
                  >
                    <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
                    {service}
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-bold mb-6 text-blue-400">Contacto</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <div className="text-gray-300">
                  <p>3 calle</p>
                  <p>Zona 15 Vista Hermosa 1</p>
                  <p>Guatemala, Guatemala</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <div className="text-gray-300">
                  <p>+502 5678-9012</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <div className="text-gray-300">
                  <p>info@sheldonbarber.com</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          className="border-t border-gray-800 mt-12 pt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-gray-400">
              <p> JULIO CÉSAR MÉNDEZ G. 090-22-10466</p>
            </div>
            
            <div className="flex items-center gap-2 text-gray-400">
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;