import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          <div className="xl:col-span-2">
            <Link to="/" className="inline-flex items-center space-x-3 mb-4">
              <img 
                src="/logo.png" 
                alt="28WebGestor Logo" 
                className="h-10 w-auto"
              />
              <span className="text-2xl font-bold gradient-text">28WebGestor</span>
            </Link>
            <p className="text-muted-foreground max-w-md">
              Soluções profissionais em desenvolvimento web e integração de agentes de IA. 
              Transformamos ideias em produtos digitais escaláveis.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Links Rápidos
            </h3>
            <div className="space-y-2">
              <Link to="/" className="block text-muted-foreground hover:text-primary transition-colors">
                Início
              </Link>
              <Link to="/projetos" className="block text-muted-foreground hover:text-primary transition-colors">
                Projetos
              </Link>
              <Link to="/blog" className="block text-muted-foreground hover:text-primary transition-colors">
                Insights
              </Link>
              <Link to="/calculadora-roi" className="block text-muted-foreground hover:text-primary transition-colors">
                Calculadora ROI
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Contato
            </h3>
            <div className="space-y-3 text-muted-foreground">
              <div className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span>Alvorada/RS</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <span>51 990104506</span>
              </div>
              <div className="text-sm">
                <p>Alessandro Aranha</p>
                <p>Paulo Gambim</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-muted-foreground">
          <p>{currentYear} 28WebGestor</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
