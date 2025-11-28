import React, { useState } from "react";
import { Calculator, TrendingUp, DollarSign, Clock, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

const ROICalculatorPage: React.FC = () => {
  const [investimento, setInvestimento] = useState<number>(50000);
  const [receitaMensal, setReceitaMensal] = useState<number>(10000);
  const [custoMensal, setCustoMensal] = useState<number>(3000);
  const [meses, setMeses] = useState<number>(12);
  const [crescimentoMensal, setCrescimentoMensal] = useState<number>(5);

  const calcularROI = () => {
    let receitaTotal = 0;
    let custoTotal = custoMensal * meses;
    let receitaAtual = receitaMensal;

    for (let i = 0; i < meses; i++) {
      receitaTotal += receitaAtual;
      receitaAtual = receitaAtual * (1 + crescimentoMensal / 100);
    }

    const lucroLiquido = receitaTotal - custoTotal - investimento;
    const roi = ((lucroLiquido / investimento) * 100);
    const paybackMeses = investimento / (receitaMensal - custoMensal);

    return {
      receitaTotal: receitaTotal.toFixed(2),
      custoTotal: custoTotal.toFixed(2),
      lucroLiquido: lucroLiquido.toFixed(2),
      roi: roi.toFixed(2),
      paybackMeses: paybackMeses.toFixed(1)
    };
  };

  const resultados = calcularROI();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  return (
    <div className="min-h-screen py-16 xl:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80')] bg-cover bg-center opacity-5" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-card/80 backdrop-blur-sm border border-primary/20 rounded-full px-6 py-3 mb-8">
            <Calculator className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-foreground">Ferramenta Interativa</span>
          </div>
          <h1 className="text-5xl xl:text-6xl font-bold mb-6">
            Calculadora de <span className="gradient-text">ROI</span>
          </h1>
          <p className="text-muted-foreground text-xl max-w-3xl mx-auto leading-relaxed">
            Calcule o retorno sobre investimento do seu projeto e descubra quanto tempo 
            levará para recuperar o investimento inicial
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <div className="space-y-6">
            <Card className="border-border hover:shadow-hover transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-2xl">
                  <DollarSign className="h-6 w-6 text-primary" />
                  <span>Parâmetros do Projeto</span>
                </CardTitle>
                <CardDescription className="text-base">
                  Insira os valores estimados para o seu projeto
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="investimento">
                    Investimento Inicial: {formatCurrency(investimento)}
                  </Label>
                  <Slider
                    id="investimento"
                    min={10000}
                    max={500000}
                    step={5000}
                    value={[investimento]}
                    onValueChange={(value) => setInvestimento(value[0])}
                    className="w-full"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="receita">
                    Receita Mensal Estimada: {formatCurrency(receitaMensal)}
                  </Label>
                  <Slider
                    id="receita"
                    min={1000}
                    max={100000}
                    step={1000}
                    value={[receitaMensal]}
                    onValueChange={(value) => setReceitaMensal(value[0])}
                    className="w-full"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="custo">
                    Custo Operacional Mensal: {formatCurrency(custoMensal)}
                  </Label>
                  <Slider
                    id="custo"
                    min={500}
                    max={50000}
                    step={500}
                    value={[custoMensal]}
                    onValueChange={(value) => setCustoMensal(value[0])}
                    className="w-full"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="meses">
                    Período de Análise: {meses} meses
                  </Label>
                  <Slider
                    id="meses"
                    min={6}
                    max={60}
                    step={1}
                    value={[meses]}
                    onValueChange={(value) => setMeses(value[0])}
                    className="w-full"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="crescimento">
                    Crescimento Mensal: {crescimentoMensal}%
                  </Label>
                  <Slider
                    id="crescimento"
                    min={0}
                    max={20}
                    step={1}
                    value={[crescimentoMensal]}
                    onValueChange={(value) => setCrescimentoMensal(value[0])}
                    className="w-full"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-border bg-gradient-to-br from-primary/5 via-card to-secondary/5 hover:shadow-hover transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-2xl">
                  <TrendingUp className="h-6 w-6 text-primary" />
                  <span>Resultados da Análise</span>
                </CardTitle>
                <CardDescription className="text-base">
                  Projeção financeira baseada nos parâmetros informados
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                  <div className="p-6 bg-card rounded-xl border border-border hover:border-accent/50 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-muted-foreground">ROI Total</span>
                      <TrendingUp className="h-5 w-5 text-accent" />
                    </div>
                    <p className="text-4xl font-bold text-accent">
                      {resultados.roi}%
                    </p>
                  </div>

                  <div className="p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-muted-foreground">Lucro Líquido</span>
                      <DollarSign className="h-5 w-5 text-primary" />
                    </div>
                    <p className="text-3xl font-bold text-primary">
                      {formatCurrency(Number(resultados.lucroLiquido))}
                    </p>
                  </div>

                  <div className="p-6 bg-card rounded-xl border border-border hover:border-secondary/50 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-muted-foreground">Tempo de Payback</span>
                      <Clock className="h-5 w-5 text-secondary" />
                    </div>
                    <p className="text-3xl font-bold text-secondary">
                      {resultados.paybackMeses} meses
                    </p>
                  </div>

                  <div className="p-6 bg-card rounded-xl border border-border hover:border-foreground/20 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-muted-foreground">Receita Total</span>
                      <TrendingUp className="h-5 w-5 text-foreground" />
                    </div>
                    <p className="text-2xl font-bold">
                      {formatCurrency(Number(resultados.receitaTotal))}
                    </p>
                  </div>

                  <div className="p-6 bg-card rounded-xl border border-border hover:border-foreground/20 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-muted-foreground">Custo Total</span>
                      <DollarSign className="h-5 w-5 text-foreground" />
                    </div>
                    <p className="text-2xl font-bold">
                      {formatCurrency(Number(resultados.custoTotal))}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-hover transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-xl">Interpretação dos Resultados</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>
                  <strong className="text-foreground">ROI Positivo:</strong> Um ROI de {resultados.roi}% 
                  indica que o projeto {Number(resultados.roi) > 0 ? "gerará lucro" : "terá prejuízo"} 
                  no período analisado.
                </p>
                <p>
                  <strong className="text-foreground">Payback:</strong> O investimento inicial será 
                  recuperado em aproximadamente {resultados.paybackMeses} meses.
                </p>
                <p>
                  <strong className="text-foreground">Crescimento:</strong> Com um crescimento mensal 
                  de {crescimentoMensal}%, a receita aumentará progressivamente ao longo do tempo.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-16">
          <Card className="border-border bg-gradient-to-br from-primary/5 via-card to-secondary/5 overflow-hidden relative">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80')] bg-cover bg-center opacity-5" />
            <CardHeader className="text-center relative z-10">
              <CardTitle className="text-3xl xl:text-4xl mb-4">
                Pronto para Iniciar seu Projeto?
              </CardTitle>
              <CardDescription className="text-lg">
                Entre em contato conosco para uma análise detalhada e personalizada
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

export default ROICalculatorPage;
