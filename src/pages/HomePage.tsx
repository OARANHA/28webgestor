import React from "react";
import { Link } from "react-router-dom";
import { Code, Bot, Cloud, Radio, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const HomePage: React.FC = () => {
  const services = [
    {
      icon: Code,
      title: "Desenvolvimento Web",
      description: "Soluções full-stack modernas com React, Next.js, Node.js e tecnologias de ponta para criar aplicações web escaláveis e performáticas."
    },
    {
      icon: Bot,
      title: "Integração de Agentes de IA",
      description: "Implementação de chatbots inteligentes e assistentes virtuais usando Claude, Gemini, GLM-4.6 e Z.AI para automatizar processos."
    },
    {
      icon: Cloud,
      title: "Soluções SaaS",
      description: "Desenvolvimento de plataformas SaaS multi-cliente com arquitetura robusta, segura e pronta para escalar."
    },
    {
      icon: Radio,
      title: "Tecnologia de Streaming",
      description: "Soluções avançadas de streaming com NDI e tecnologias de transmissão ao vivo para eventos e produções profissionais."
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
      <section className="relative py-20 xl:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-card border border-border rounded-full px-4 py-2 mb-6">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm text-muted-foreground">Desenvolvimento Web & IA</span>
            </div>
            <h1 className="text-4xl xl:text-6xl font-bold mb-6">
              Transformamos <span className="gradient-text">Ideias</span> em{" "}
              <span className="gradient-text">Soluções Digitais</span>
            </h1>
            <p className="text-lg xl:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Especialistas em desenvolvimento web full-stack e integração de agentes de IA. 
              Criamos produtos SaaS escaláveis e soluções tecnológicas inovadoras para o seu negócio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/projetos">
                <Button size="lg" className="w-full sm:w-auto">
                  Ver Projetos
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/calculadora-roi">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  Calcular ROI
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 xl:py-24 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl xl:text-4xl font-bold mb-4">Nossos Serviços</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Oferecemos soluções completas para transformar seu negócio digitalmente
            </p>
          </div>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className="border-border hover:shadow-hover transition-all duration-300 hover:scale-[1.02]"
              >
                <CardHeader>
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                      <CardDescription className="text-base">
                        {service.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 xl:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl xl:text-4xl font-bold mb-4">Stack Tecnológico</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Utilizamos as tecnologias mais modernas e confiáveis do mercado
            </p>
          </div>
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-primary">Frontend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {techStack.frontend.map((tech, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-md text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-secondary">Backend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {techStack.backend.map((tech, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-secondary/10 text-secondary rounded-md text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-accent">Integração de IA</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {techStack.ai.map((tech, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-accent/10 text-accent rounded-md text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-primary">Bancos de Dados</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {techStack.database.map((tech, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-md text-sm"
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

      <section className="py-16 xl:py-24 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl xl:text-4xl font-bold mb-6">
            Pronto para Transformar seu Negócio?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Entre em contato conosco e descubra como podemos ajudar a levar seu projeto ao próximo nível
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/projetos">
              <Button size="lg" className="w-full sm:w-auto">
                Ver Nossos Projetos
              </Button>
            </Link>
            <a href="tel:51990104506">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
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
