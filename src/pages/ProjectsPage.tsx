import React from "react";
import { ExternalLink, Users, ShoppingCart, Radio, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const ProjectsPage: React.FC = () => {
  const projects = [
    {
      title: "28webGestor",
      description: "Plataforma SaaS completa de gestão multi-cliente com recursos avançados de administração, controle de usuários e relatórios em tempo real.",
      icon: Users,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
      tags: ["SaaS", "React", "Node.js", "PostgreSQL"],
      features: [
        "Gestão multi-tenant",
        "Dashboard analítico",
        "Controle de permissões",
        "API RESTful completa"
      ],
      color: "primary"
    },
    {
      title: "prorevesttintas.com.br",
      description: "E-commerce moderno integrado com chatbot de IA para atendimento automatizado, recomendações personalizadas e suporte ao cliente 24/7.",
      icon: ShoppingCart,
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80",
      tags: ["E-commerce", "IA", "Chatbot", "Next.js"],
      features: [
        "Catálogo de produtos",
        "Chatbot inteligente",
        "Sistema de pagamento",
        "Recomendações por IA"
      ],
      color: "secondary"
    },
    {
      title: "28web Studio",
      description: "Solução profissional de streaming com tecnologia NDI para transmissões ao vivo de alta qualidade, ideal para eventos corporativos e produções.",
      icon: Radio,
      image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200&q=80",
      tags: ["Streaming", "NDI", "WebRTC", "Go"],
      features: [
        "Streaming em tempo real",
        "Suporte NDI",
        "Multi-câmera",
        "Baixa latência"
      ],
      color: "accent"
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case "primary":
        return {
          bg: "bg-primary/10",
          text: "text-primary",
          border: "border-primary/20"
        };
      case "secondary":
        return {
          bg: "bg-secondary/10",
          text: "text-secondary",
          border: "border-secondary/20"
        };
      case "accent":
        return {
          bg: "bg-accent/10",
          text: "text-accent",
          border: "border-accent/20"
        };
      default:
        return {
          bg: "bg-primary/10",
          text: "text-primary",
          border: "border-primary/20"
        };
    }
  };

  return (
    <div className="min-h-screen py-16 xl:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl xl:text-6xl font-bold mb-6">
            Projetos em <span className="gradient-text">Destaque</span>
          </h1>
          <p className="text-muted-foreground text-xl max-w-3xl mx-auto leading-relaxed">
            Conheça alguns dos nossos principais projetos que demonstram nossa expertise 
            em desenvolvimento web, integração de IA e soluções tecnológicas inovadoras.
          </p>
        </div>

        <div className="space-y-12">
          {projects.map((project, index) => {
            const colors = getColorClasses(project.color);
            return (
              <Card 
                key={index}
                className="border-border hover:shadow-hover transition-all duration-300 overflow-hidden group"
              >
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-0">
                  <div className="relative h-64 xl:h-auto overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-card/80 to-transparent" />
                    <div className="absolute top-6 left-6">
                      <div className={`p-4 ${colors.bg} backdrop-blur-sm rounded-xl`}>
                        <project.icon className={`h-8 w-8 ${colors.text}`} />
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-8 xl:p-10">
                    <CardTitle className="text-3xl mb-4">{project.title}</CardTitle>
                    <CardDescription className="text-base leading-relaxed mb-6">
                      {project.description}
                    </CardDescription>

                    <div className="space-y-6">
                      <div>
                        <h4 className="text-sm font-semibold text-muted-foreground mb-3">
                          Tecnologias
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag, tagIndex) => (
                            <Badge 
                              key={tagIndex}
                              variant="outline"
                              className={`${colors.border} ${colors.text} px-4 py-1.5`}
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-muted-foreground mb-3">
                          Principais Recursos
                        </h4>
                        <div className="grid grid-cols-1 gap-3">
                          {project.features.map((feature, featureIndex) => (
                            <div 
                              key={featureIndex}
                              className="flex items-center space-x-3"
                            >
                              <CheckCircle2 className={`h-5 w-5 ${colors.text} flex-shrink-0`} />
                              <span className="text-foreground">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-20">
          <Card className="border-border bg-gradient-to-br from-primary/5 via-card to-secondary/5 overflow-hidden relative">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80')] bg-cover bg-center opacity-5" />
            <CardHeader className="text-center relative z-10">
              <CardTitle className="text-3xl xl:text-4xl mb-4">
                Interessado em um Projeto Similar?
              </CardTitle>
              <CardDescription className="text-lg">
                Entre em contato conosco para discutir como podemos ajudar a transformar sua ideia em realidade
              </CardDescription>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:51990104506">
                  <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6 glow-effect-orange">
                    Ligar Agora
                  </Button>
                </a>
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-6 border-orange/30 hover:bg-orange/10 text-orange">
                  51 990104506
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
