import React from "react";
import { ExternalLink, Users, ShoppingCart, Radio } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const ProjectsPage: React.FC = () => {
  const projects = [
    {
      title: "28webGestor",
      description: "Plataforma SaaS completa de gestão multi-cliente com recursos avançados de administração, controle de usuários e relatórios em tempo real.",
      icon: Users,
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
        <div className="text-center mb-12">
          <h1 className="text-4xl xl:text-5xl font-bold mb-4">
            Projetos em <span className="gradient-text">Destaque</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Conheça alguns dos nossos principais projetos que demonstram nossa expertise 
            em desenvolvimento web, integração de IA e soluções tecnológicas inovadoras.
          </p>
        </div>

        <div className="space-y-8">
          {projects.map((project, index) => {
            const colors = getColorClasses(project.color);
            return (
              <Card 
                key={index}
                className="border-border hover:shadow-hover transition-all duration-300"
              >
                <CardHeader>
                  <div className="flex flex-col xl:flex-row xl:items-start xl:justify-between gap-4">
                    <div className="flex items-start space-x-4">
                      <div className={`p-4 ${colors.bg} rounded-lg`}>
                        <project.icon className={`h-8 w-8 ${colors.text}`} />
                      </div>
                      <div>
                        <CardTitle className="text-2xl mb-2">{project.title}</CardTitle>
                        <CardDescription className="text-base">
                          {project.description}
                        </CardDescription>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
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
                            className={`${colors.border} ${colors.text}`}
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
                      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
                        {project.features.map((feature, featureIndex) => (
                          <div 
                            key={featureIndex}
                            className="flex items-center space-x-2"
                          >
                            <div className={`h-1.5 w-1.5 rounded-full ${colors.bg}`} />
                            <span className="text-sm text-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <Card className="border-border bg-card/50">
            <CardHeader>
              <CardTitle className="text-2xl">Interessado em um Projeto Similar?</CardTitle>
              <CardDescription className="text-base">
                Entre em contato conosco para discutir como podemos ajudar a transformar sua ideia em realidade
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:51990104506">
                  <Button size="lg" className="w-full sm:w-auto">
                    Ligar Agora
                  </Button>
                </a>
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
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
