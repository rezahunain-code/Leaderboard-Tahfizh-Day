import bisLogo from "@/assets/bis-logo.png";
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Logo & About */}
          <div className="text-center md:text-left">
            <div className="flex justify-center md:justify-start mb-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                <img 
                  src={bisLogo} 
                  alt="Bandung Islamic School" 
                  className="h-16 w-auto"
                />
              </div>
            </div>
            <h3 className="text-xl font-bold mb-2">Bandung Islamic School</h3>
            <p className="text-primary-foreground/80 text-sm">
              Membentuk generasi Qurani yang berprestasi dan berakhlak mulia
            </p>
          </div>

          {/* Contact Info */}
          <div className="text-center md:text-left">
            <h4 className="text-lg font-semibold mb-4">Kontak Kami</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <MapPin className="h-4 w-4" />
                <span className="text-sm text-primary-foreground/80">
                  Jl. Pendidikan No. 123, Bandung
                </span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2">
                <Phone className="h-4 w-4" />
                <span className="text-sm text-primary-foreground/80">
                  (022) 1234-5678
                </span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2">
                <Mail className="h-4 w-4" />
                <span className="text-sm text-primary-foreground/80">
                  info@bis-bandung.sch.id
                </span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="text-center md:text-left">
            <h4 className="text-lg font-semibold mb-4">Ikuti Kami</h4>
            <div className="flex justify-center md:justify-start gap-4">
              <a 
                href="#" 
                className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors duration-300"
                aria-label="Youtube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
            <p className="text-sm text-primary-foreground/80 mt-4">
              @bandungislamicschool
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-foreground/20 pt-6 text-center">
          <p className="text-sm text-primary-foreground/80">
            © {currentYear} SD Bandung Islamic School. All rights reserved.
          </p>
          <p className="text-xs text-primary-foreground/60 mt-2">
            Developed with ❤️ for the love of Al-Qur'an
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
