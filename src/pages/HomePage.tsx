import React from "react";
import { Link } from "react-router-dom";
import { Code, Bot, Cloud, Radio, ArrowRight, Sparkles, CheckCircle2, Zap, Target, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const HomePage: React.FC = () => {
  const services = [
    {
      icon: Code,
      title: "Desenvolvimento Web",
      description: "Soluções full-stack modernas com React, Next.js, Node.js e tecnologias de ponta para criar aplicações web escaláveis e performáticas.",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80"
    },
    {
      icon: Bot,
      title: "Integração de Agentes de IA",
      description: "Implementação de chatbots inteligentes e assistentes virtuais usando Claude, Gemini, GLM-4.6 e Z.AI para automatizar processos.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80"
    },
    {
      icon: Cloud,
      title: "Soluções SaaS",
      description: "Desenvolvimento de plataformas SaaS multi-cliente com arquitetura robusta, segura e pronta para escalar.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80"
    },
    {
      icon: Radio,
      title: "Tecnologia de Streaming",
      description: "Soluções avançadas de streaming com NDI e tecnologias de transmissão ao vivo para eventos e produções profissionais.",
      image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&q=80"
    }
  ];

  const benefits = [
    {
      icon: Zap,
      title: "Desenvolvimento Ágil",
      description: "Entregas rápidas com metodologias modernas"
    },
    {
      icon: Target,
      title: "Foco em Resultados",
      description: "Soluções orientadas aos seus objetivos"
    },
    {
      icon: Rocket,
      title: "Tecnologia de Ponta",
      description: "Stack moderno e escalável"
    }
  ];

  const techStack = {
    frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    backend: ["Node.js", "Python", "Go"],
    ai: ["Claude", "Gemini", "GLM-4.6", "Z.AI"],
    database: ["PostgreSQL", "Prisma", "Supabase"]
  };

  return (
    <div className="min-h-screen">
      <section className="relative py-20 xl:py-40 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-card/80 backdrop-blur-sm border border-primary/20 rounded-full px-6 py-3 mb-8 animate-fade-in">
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-foreground">Desenvolvimento Web & IA</span>
            </div>
            <h1 className="text-5xl xl:text-7xl font-bold mb-8 leading-tight animate-fade-in">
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
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      <section className="py-16 xl:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-20">
            {benefits.map((benefit, index) => (
              <Card key={index} className="border-border bg-card/50 backdrop-blur-sm hover:shadow-hover transition-all duration-300 hover:scale-105">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-primary/10 rounded-xl">
                      <benefit.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{benefit.title}</CardTitle>
                      <CardDescription>{benefit.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="text-center mb-16">
            <h2 className="text-4xl xl:text-5xl font-bold mb-6">
              Nossos <span className="gradient-text">Serviços</span>
            </h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
              Oferecemos soluções completas para transformar seu negócio digitalmente
            </p>
          </div>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className="border-border overflow-hidden hover:shadow-hover transition-all duration-300 hover:scale-[1.02] group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="p-3 bg-primary/90 backdrop-blur-sm rounded-xl">
                      <service.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 xl:py-24 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl xl:text-5xl font-bold mb-6">
              Stack <span className="gradient-text">Tecnológico</span>
            </h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
              Utilizamos as tecnologias mais modernas e confiáveis do mercado
            </p>
          </div>
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            <Card className="border-border hover:shadow-hover transition-all duration-300 hover:scale-105">
              <CardHeader>
                <CardTitle className="text-primary text-xl">Frontend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {techStack.frontend.map((tech, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium hover:bg-primary/20 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-hover transition-all duration-300 hover:scale-105">
              <CardHeader>
                <CardTitle className="text-secondary text-xl">Backend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {techStack.backend.map((tech, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-secondary/10 text-secondary rounded-lg text-sm font-medium hover:bg-secondary/20 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-hover transition-all duration-300 hover:scale-105">
              <CardHeader>
                <CardTitle className="text-accent text-xl">Integração de IA</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {techStack.ai.map((tech, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-accent/10 text-accent rounded-lg text-sm font-medium hover:bg-accent/20 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-hover transition-all duration-300 hover:scale-105">
              <CardHeader>
                <CardTitle className="text-primary text-xl">Bancos de Dados</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {techStack.database.map((tech, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium hover:bg-primary/20 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 xl:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl xl:text-5xl font-bold mb-8">
            Pronto para Transformar seu <span className="gradient-text">Negócio</span>?
          </h2>
          <p className="text-muted-foreground text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            Entre em contato conosco e descubra como podemos ajudar a levar seu projeto ao próximo nível
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/projetos">
              <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6 glow-effect">
                Ver Nossos Projetos
              </Button>
            </Link>
            <a href="tel:51990104506">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-6 border-primary/30 hover:bg-primary/10">
                Ligar Agora
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
