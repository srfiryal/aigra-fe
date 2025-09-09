import React from 'react';
import { Wheat } from 'lucide-react';

const Footer = ({ handleCTAClick }) => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-4 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                <Wheat className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold">Aigra</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Memimpin transformasi digital sektor pertanian Indonesia dengan teknologi pengeringan pasca panen yang inovatif, berkelanjutan, dan menguntungkan untuk semua.
            </p>
            <div className="flex space-x-4">
              {['Facebook', 'Instagram', 'LinkedIn', 'YouTube'].map((social) => (
                <button
                  key={social}
                  onClick={() => handleCTAClick('social')}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors"
                >
                  <span className="text-sm">{social[0]}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Produk</span>
            <ul className="space-y-3 text-gray-300">
              <li><button onClick={() => handleCTAClick('product')} className="hover:text-green-400 transition-colors">Aigra Compact</button></li>
              <li><button onClick={() => handleCTAClick('product')} className="hover:text-green-400 transition-colors">Aigra Professional</button></li>
              <li><button onClick={() => handleCTAClick('product')} className="hover:text-green-400 transition-colors">Aigra Industrial</button></li>
              <li><button onClick={() => handleCTAClick('service')} className="hover:text-green-400 transition-colors">Layanan Maintenance</button></li>
            </ul>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Perusahaan</span>
            <ul className="space-y-3 text-gray-300">
              <li><button onClick={() => handleCTAClick('about')} className="hover:text-green-400 transition-colors">Tentang Kami</button></li>
              <li><button onClick={() => handleCTAClick('career')} className="hover:text-green-400 transition-colors">Karir</button></li>
              <li><button onClick={() => handleCTAClick('news')} className="hover:text-green-400 transition-colors">Berita</button></li>
              <li><button onClick={() => handleCTAClick('contact')} className="hover:text-green-400 transition-colors">Kontak</button></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Aigra. Semua hak cipta dilindungi.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button onClick={() => handleCTAClick('privacy')} className="text-gray-400 hover:text-green-400 text-sm transition-colors">
              Kebijakan Privasi
            </button>
            <button onClick={() => handleCTAClick('terms')} className="text-gray-400 hover:text-green-400 text-sm transition-colors">
              Syarat & Ketentuan
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;