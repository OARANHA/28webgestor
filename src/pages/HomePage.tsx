import React from "react";
import { Link } from "react-router-dom";
import { Code, Bot, Cloud, Radio, CheckCircle2, Zap, Target, Rocket, Shield, Users, TrendingUp, Smartphone, Globe, Lock, BarChart3, Headphones, DollarSign, Package, ShoppingCart, FileText, Briefcase, Calendar, CreditCard, Warehouse, PieChart, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import HeroSection from "@/components/HeroSection";

const HomePage: React.FC = () => {
  const managementModules = [
    {
      icon: DollarSign,
      title: "Gestão Financeira",
      description: "Controle completo de contas a pagar e receber, fluxo de caixa, conciliação bancária e relatórios financeiros detalhados.",
      features: ["Contas a Pagar/Receber", "Fluxo de Caixa", "Conciliação Bancária", "DRE e Balanço"]
    },
    {
      icon: Package,
      title: "Controle de Estoque",
      description: "Gestão inteligente de inventário com controle de entrada e saída, alertas de estoque mínimo e rastreabilidade completa.",
      features: ["Entrada e Saída", "Inventário", "Código de Barras", "Lote e Validade"]
    },
    {
      icon: ShoppingCart,
      title: "Gestão de Vendas",
      description: "Sistema completo de vendas com PDV, emissão de notas fiscais, controle de comissões e análise de performance.",
      features: ["PDV Integrado", "Nota Fiscal", "Comissões", "Metas de Vendas"]
    },
    {
      icon: FileText,
      title: "Gestão de Compras",
      description: "Otimize suas compras com cotações, pedidos, controle de fornecedores e análise de custos.",
      features: ["Cotações", "Pedidos", "Fornecedores", "Análise de Custos"]
    },
    {
      icon: Briefcase,
      title: "CRM e Relacionamento",
      description: "Gerencie seus clientes, oportunidades de negócio, histórico de interações e funil de vendas.",
      features: ["Cadastro de Clientes", "Funil de Vendas", "Histórico", "Follow-up"]
    },
    {
      icon: Calendar,
      title: "Gestão de Serviços",
      description: "Controle de ordens de serviço, agendamentos, equipes técnicas e acompanhamento de projetos.",
      features: ["Ordem de Serviço", "Agendamento", "Equipes", "Projetos"]
    },
    {
      icon: CreditCard,
      title: "Gestão Fiscal",
      description: "Emissão de documentos fiscais, apuração de impostos, SPED e conformidade com legislação.",
      features: ["NF-e / NFC-e", "Impostos", "SPED Fiscal", "Conformidade"]
    },
    {
      icon: Warehouse,
      title: "Gestão de Produção",
      description: "Planejamento e controle de produção, ordens de fabricação, consumo de materiais e custos.",
      features: ["Ordem de Produção", "Consumo", "Custos", "Planejamento"]
    },
    {
      icon: PieChart,
      title: "Business Intelligence",
      description: "Dashboards interativos, relatórios gerenciais, indicadores de performance e análise de dados.",
      features: ["Dashboards", "KPIs", "Relatórios", "Análise de Dados"]
    }
  ];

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

  const features = [
    {
      icon: Shield,
      title: "Segurança Avançada",
      description: "Proteção de dados com criptografia e autenticação robusta"
    },
    {
      icon: Smartphone,
      title: "Design Responsivo",
      description: "Interfaces adaptáveis para todos os dispositivos"
    },
    {
      icon: Globe,
      title: "Acesso em Nuvem",
      description: "Disponibilidade 24/7 de qualquer lugar do mundo"
    },
    {
      icon: Lock,
      title: "Conformidade LGPD",
      description: "Soluções em conformidade com legislação de dados"
    },
    {
      icon: BarChart3,
      title: "Analytics Integrado",
      description: "Dashboards e relatórios em tempo real"
    },
    {
      icon: Headphones,
      title: "Suporte Dedicado",
      description: "Equipe especializada para atender suas necessidades"
    }
  ];

  const advantages = [
    {
      title: "Aumente sua Produtividade",
      description: "Automatize processos repetitivos e foque no que realmente importa para o crescimento do seu negócio.",
      stats: "até 70%",
      label: "mais eficiência"
    },
    {
      title: "Reduza Custos Operacionais",
      description: "Elimine desperdícios e otimize recursos com soluções inteligentes e integradas.",
      stats: "até 50%",
      label: "economia"
    },
    {
      title: "Escale seu Negócio",
      description: "Infraestrutura preparada para crescer junto com sua empresa, sem limitações.",
      stats: "100%",
      label: "escalável"
    },
    {
      title: "Tome Decisões Inteligentes",
      description: "Dados em tempo real e relatórios detalhados para decisões estratégicas assertivas.",
      stats: "24/7",
      label: "monitoramento"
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
      <HeroSection />

      <section className="py-16 xl:py-24 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl xl:text-5xl font-bold mb-6">
              Sistema de <span className="gradient-text">Gestão Empresarial</span> Completo
            </h2>
            <p className="text-muted-foreground text-xl max-w-3xl mx-auto leading-relaxed">
              Desenvolvemos sistemas de gestão personalizados que integram todos os processos do seu negócio. 
              Controle financeiro, estoque, vendas, compras e muito mais em uma única plataforma.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
            {managementModules.map((module, index) => {
              const isOrangeAccent = index % 3 === 1;
              return (
                <Card 
                  key={index} 
                  className="border-border hover:shadow-hover transition-all duration-300 hover:scale-105 group"
                >
                  <CardHeader>
                    <div className="flex items-start space-x-4 mb-4">
                      <div className={`p-3 rounded-xl flex-shrink-0 transition-colors ${
                        isOrangeAccent 
                          ? 'bg-orange/10 group-hover:bg-orange/20' 
                          : 'bg-primary/10 group-hover:bg-primary/20'
                      }`}>
                        <module.icon className={`h-6 w-6 ${isOrangeAccent ? 'text-orange' : 'text-primary'}`} />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2">{module.title}</CardTitle>
                        <CardDescription className="text-sm leading-relaxed">
                          {module.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {module.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-2">
                          <CheckCircle2 className={`h-4 w-4 flex-shrink-0 ${isOrangeAccent ? 'text-orange' : 'text-primary'}`} />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="bg-gradient-to-br from-primary/5 via-card to-secondary/5 rounded-2xl p-8 xl:p-12 border border-border">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-4">
                  Sistema <span className="gradient-text">100% Personalizável</span>
                </h3>
                <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                  Cada negócio tem suas particularidades. Por isso, desenvolvemos sistemas de gestão 
                  totalmente adaptados à sua realidade, com os módulos e funcionalidades que você realmente precisa.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Settings className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Módulos Sob Medida</h4>
                      <p className="text-sm text-muted-foreground">
                        Escolha apenas os módulos necessários para o seu negócio
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Globe className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Acesso em Nuvem</h4>
                      <p className="text-sm text-muted-foreground">
                        Gerencie seu negócio de qualquer lugar, a qualquer momento
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Users className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Multi-usuário e Multi-empresa</h4>
                      <p className="text-sm text-muted-foreground">
                        Controle de permissões e gestão de múltiplas empresas
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80" 
                  alt="Dashboard de Gestão"
                  className="rounded-xl w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 xl:py-24" id="servicos">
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

      <section className="py-16 xl:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl xl:text-5xl font-bold mb-6">
              Por que Escolher a <span className="gradient-text">28WebGestor</span>?
            </h2>
            <p className="text-muted-foreground text-xl max-w-3xl mx-auto">
              Transforme seu negócio com soluções tecnológicas que geram resultados reais
            </p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-16">
            {advantages.map((advantage, index) => (
              <Card key={index} className="border-border hover:shadow-hover transition-all duration-300 group">
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <CardTitle className="text-2xl flex-1">{advantage.title}</CardTitle>
                    <div className="text-right">
                      <div className="text-3xl font-bold gradient-text">{advantage.stats}</div>
                      <div className="text-sm text-muted-foreground">{advantage.label}</div>
                    </div>
                  </div>
                  <CardDescription className="text-base leading-relaxed">
                    {advantage.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-border hover:shadow-hover transition-all duration-300 hover:scale-105">
                <CardHeader>
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-primary/10 rounded-xl flex-shrink-0">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg mb-2">{feature.title}</CardTitle>
                      <CardDescription className="text-sm">
                        {feature.description}
                      </CardDescription>
                    </div>
                  </div>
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

      <section className="py-16 xl:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl xl:text-5xl font-bold mb-6">
                Soluções <span className="gradient-text">Personalizadas</span> para seu Negócio
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Na 28WebGestor, entendemos que cada negócio é único. Por isso, desenvolvemos 
                soluções sob medida que se adaptam perfeitamente às suas necessidades específicas.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Análise Detalhada</h3>
                    <p className="text-muted-foreground">
                      Estudamos profundamente seu negócio para criar a solução ideal
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Desenvolvimento Iterativo</h3>
                    <p className="text-muted-foreground">
                      Entregas incrementais com feedback constante durante todo o processo
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Suporte Contínuo</h3>
                    <p className="text-muted-foreground">
                      Acompanhamento e manutenção para garantir o sucesso do seu projeto
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <Link to="/projetos">
                  <Button size="lg" className="text-lg px-8 py-6 bg-orange hover:bg-orange/90 text-orange-foreground glow-effect-orange">
                    Conheça Nossos Projetos
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80" 
                  alt="Equipe trabalhando"
                  className="w-full h-auto rounded-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 xl:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange/10 via-transparent to-primary/10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl xl:text-5xl font-bold mb-8">
            Pronto para Transformar seu <span className="gradient-text">Negócio</span>?
          </h2>
          <p className="text-muted-foreground text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            Entre em contato conosco e descubra como podemos ajudar a levar seu projeto ao próximo nível
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/projetos">
              <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6 bg-orange hover:bg-orange/90 text-orange-foreground glow-effect-orange">
                Ver Nossos Projetos
              </Button>
            </Link>
            <a href="tel:51990104506">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-6 border-orange/30 hover:bg-orange/10 text-orange">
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
