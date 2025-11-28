import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Code, Bot, Cloud, Radio, Calculator, FileText, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection: React.FC = () => {
  const leftMenu = [
    { icon: Code, label: "Desenvolvimento", href: "#servicos" },
    { icon: Bot, label: "IA", href: "#servicos" },
    { icon: Cloud, label: "SaaS", href: "#servicos" },
    { icon: Radio, label: "Streaming", href: "#servicos" }
  ];

  const rightMenu = [
    { icon: FileText, label: "Projetos", href: "/projetos" },
    { icon: Calculator, label: "ROI", href: "/calculadora-roi" },
    { icon: FileText, label: "Insights", href: "/blog" },
    { icon: Phone, label: "Contato", href: "tel:51990104506" }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/95" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
      
      <div className="hidden xl:flex fixed left-8 top-1/2 -translate-y-1/2 z-40 flex-col gap-4">
        {leftMenu.map((item, index) => (
          <a
            key={index}
            href={item.href}
            className="group relative"
          >
            <div className="flex items-center gap-3">
              <div className="p-4 bg-card/40 backdrop-blur-md border border-border/50 rounded-xl hover:bg-card/60 hover:border-primary/50 transition-all duration-300 hover:scale-110 glow-effect">
                <item.icon className="h-6 w-6 text-primary" />
              </div>
              <span className="absolute left-full ml-4 px-4 py-2 bg-card/90 backdrop-blur-md border border-border/50 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                {item.label}
              </span>
            </div>
          </a>
        ))}
      </div>

      <div className="hidden xl:flex fixed right-8 top-1/2 -translate-y-1/2 z-40 flex-col gap-4">
        {rightMenu.map((item, index) => (
          item.href.startsWith('/') ? (
            <Link
              key={index}
              to={item.href}
              className="group relative"
            >
              <div className="flex items-center gap-3">
                <span className="absolute right-full mr-4 px-4 py-2 bg-card/90 backdrop-blur-md border border-border/50 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  {item.label}
                </span>
                <div className="p-4 bg-card/40 backdrop-blur-md border border-border/50 rounded-xl hover:bg-card/60 hover:border-primary/50 transition-all duration-300 hover:scale-110 glow-effect">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
            </Link>
          ) : (
            <a
              key={index}
              href={item.href}
              className="group relative"
            >
              <div className="flex items-center gap-3">
                <span className="absolute right-full mr-4 px-4 py-2 bg-card/90 backdrop-blur-md border border-border/50 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  {item.label}
                </span>
                <div className="p-4 bg-card/40 backdrop-blur-md border border-border/50 rounded-xl hover:bg-card/60 hover:border-primary/50 transition-all duration-300 hover:scale-110 glow-effect">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
            </a>
          )
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
        <div className="text-center max-w-5xl mx-auto">
          <div className="inline-flex items-center space-x-2 bg-card/80 backdrop-blur-sm border border-primary/20 rounded-full px-6 py-3 mb-8 animate-fade-in">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-foreground">Desenvolvimento Web & IA</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl xl:text-8xl font-bold mb-8 leading-tight animate-fade-in">
            Transformamos <span className="gradient-text">Ideias</span> em{" "}
            <span className="gradient-text">Soluções Digitais</span>
          </h1>
          
          <p className="text-xl xl:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in">
            Especialistas em desenvolvimento web full-stack e integração de agentes de IA. 
            Criamos produtos SaaS escaláveis e soluções tecnológicas inovadoras para o seu negócio.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
            <Link to="/projetos">
              <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6 glow-effect">
                Ver Projetos
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/calculadora-roi">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-6 border-primary/30 hover:bg-primary/10">
                Calcular ROI
              </Button>
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-2 xl:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">10+</div>
              <div className="text-sm text-muted-foreground">Projetos Entregues</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">5+</div>
              <div className="text-sm text-muted-foreground">Anos de Experiência</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">100%</div>
              <div className="text-sm text-muted-foreground">Satisfação</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Suporte</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
