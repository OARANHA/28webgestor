import React from "react";
import { Search, Calendar, Tag, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const BlogPage: React.FC = () => {
  return (
    <div className="min-h-screen py-16 xl:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl xl:text-5xl font-bold mb-4">
            <span className="gradient-text">Insights</span> & Artigos
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Insights sobre desenvolvimento web, inteligência artificial e as últimas tendências em tecnologia
          </p>
        </div>

        <div className="mb-12">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Buscar artigos..."
                className="pl-10 h-12"
                disabled
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2">
            <Card className="border-border">
              <CardHeader>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="h-4 w-4" />
                  <span>Em breve</span>
                </div>
                <CardTitle className="text-2xl">Área de Insights em Desenvolvimento</CardTitle>
                <CardDescription className="text-base">
                  Estamos preparando conteúdo exclusivo sobre desenvolvimento web, 
                  integração de IA e as melhores práticas do mercado.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-6 bg-card border border-border rounded-lg">
                    <h3 className="font-semibold text-lg mb-2">Próximos Tópicos</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex items-start space-x-2">
                        <ArrowRight className="h-5 w-5 mt-0.5 flex-shrink-0 text-primary" />
                        <span>Como integrar agentes de IA em aplicações web modernas</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <ArrowRight className="h-5 w-5 mt-0.5 flex-shrink-0 text-primary" />
                        <span>Arquitetura de plataformas SaaS escaláveis</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <ArrowRight className="h-5 w-5 mt-0.5 flex-shrink-0 text-primary" />
                        <span>Melhores práticas em desenvolvimento full-stack</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <ArrowRight className="h-5 w-5 mt-0.5 flex-shrink-0 text-primary" />
                        <span>Tecnologias de streaming e transmissão ao vivo</span>
                      </li>
                    </ul>
                  </div>

                  <div className="p-6 bg-primary/5 border border-primary/20 rounded-lg">
                    <h3 className="font-semibold text-lg mb-2">Integração com Backend</h3>
                    <p className="text-muted-foreground mb-4">
                      Esta seção será integrada ao nosso sistema de gerenciamento de conteúdo, 
                      permitindo publicação e atualização dinâmica de artigos.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="border-primary/20 text-primary">
                        Sistema de Categorias
                      </Badge>
                      <Badge variant="outline" className="border-primary/20 text-primary">
                        Busca Avançada
                      </Badge>
                      <Badge variant="outline" className="border-primary/20 text-primary">
                        Tags Dinâmicas
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Tag className="h-5 w-5 text-primary" />
                  <span>Categorias</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {[
                    "Desenvolvimento Web",
                    "Inteligência Artificial",
                    "SaaS",
                    "Streaming",
                    "Tutoriais",
                    "Casos de Uso"
                  ].map((category, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      className="w-full justify-start"
                      disabled
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50">
              <CardHeader>
                <CardTitle>Fique Atualizado</CardTitle>
                <CardDescription>
                  Em breve você poderá se inscrever para receber novos artigos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Input
                    type="email"
                    placeholder="Seu e-mail"
                    disabled
                  />
                  <Button className="w-full" disabled>
                    Inscrever-se
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
