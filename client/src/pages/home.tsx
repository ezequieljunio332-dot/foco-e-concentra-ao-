import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  Target, 
  TrendingUp, 
  BookOpen, 
  CheckCircle2, 
  Clock, 
  Users, 
  Zap,
  Shield,
  Download
} from "lucide-react";
import ebookCover from "@assets/1763498931_1763570808811.png";

export default function Home() {
  const handleCheckout = () => {
    const whatsappNumber = '5531928128424';
    const message = encodeURIComponent('Olá! Tenho interesse no e-book "Como ter mais Foco e Concentração" por R$ 19,90. Gostaria de fazer a compra via PIX.');
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  const benefits = [
    {
      icon: Brain,
      title: "Técnicas de Neurociência",
      description: "Métodos baseados em estudos científicos sobre como o cérebro funciona"
    },
    {
      icon: Target,
      title: "Foco Direcionado",
      description: "Aprenda a eliminar distrações e manter atenção no que realmente importa"
    },
    {
      icon: TrendingUp,
      title: "Produtividade Aumentada",
      description: "Multiplique seus resultados com estratégias comprovadas"
    },
    {
      icon: BookOpen,
      title: "Conteúdo Prático",
      description: "Exercícios aplicáveis imediatamente no seu dia a dia"
    },
    {
      icon: Clock,
      title: "Gestão de Tempo",
      description: "Técnicas para organizar suas tarefas e prioridades com eficiência"
    },
    {
      icon: Zap,
      title: "Resultados Rápidos",
      description: "Veja mudanças significativas em poucos dias de aplicação"
    }
  ];

  const specifications = [
    "25 páginas objetivas e práticas",
    "Estratégias para melhorar foco e concentração",
    "Técnicas baseadas em neurociência e produtividade",
    "Exercícios práticos aplicáveis",
    "Design profissional e leitura fácil",
    "Ideal para estudantes, profissionais e empreendedores"
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b py-6">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-xl font-bold text-primary">Foco & Concentração</h2>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight">
                  Como ter mais{" "}
                  <span className="text-primary text-5xl md:text-6xl lg:text-7xl font-extrabold block mt-2">
                    FOCO E CONCENTRAÇÃO
                  </span>
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground font-medium">
                  Guia completo com 25 páginas para transformar sua produtividade
                </p>
              </div>

              {/* Price Display */}
              <div className="space-y-4">
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="space-y-1">
                    <p className="text-lg text-muted-foreground line-through opacity-60">
                      De R$ 79,90
                    </p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-muted-foreground text-2xl">Por apenas</span>
                      <span className="text-5xl md:text-6xl font-extrabold text-accent">
                        R$ 19,90
                      </span>
                    </div>
                  </div>
                  <Badge className="bg-accent text-accent-foreground text-lg px-4 py-2 font-bold">
                    ECONOMIZE R$ 60
                  </Badge>
                </div>

                {/* CTA Button */}
                <Button 
                  size="lg"
                  onClick={handleCheckout}
                  data-testid="button-checkout-hero"
                  className="w-full sm:w-auto bg-accent hover:bg-accent text-accent-foreground px-12 py-6 text-xl font-semibold uppercase shadow-lg hover:shadow-xl transition-all hover:scale-105"
                >
                  <Download className="mr-2 h-6 w-6" />
                  PAGUE COM O PIX
                </Button>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="h-4 w-4" />
                  <span>Pagamento 100% seguro via PIX</span>
                </div>
              </div>
            </div>

            {/* Right Column - E-book Cover */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <img 
                  src={ebookCover} 
                  alt="Capa do E-book Como ter mais Foco e Concentração"
                  data-testid="img-ebook-cover"
                  className="max-w-sm md:max-w-md w-full h-auto shadow-2xl rounded-lg transform hover:rotate-2 transition-transform duration-300"
                />
                <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground rounded-full w-24 h-24 flex items-center justify-center font-bold text-center p-4 shadow-xl">
                  <span className="text-sm">Acesso Imediato</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Transforme Sua Produtividade
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Descubra estratégias comprovadas para alcançar seu máximo potencial
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <Card 
                key={index}
                data-testid={`card-benefit-${index}`}
                className="p-6 hover-elevate active-elevate-2 transition-all border-card-border bg-card"
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center">
                    <benefit.icon className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-card-foreground mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-base text-muted-foreground leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Specifications Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              O que você vai encontrar
            </h2>
            <p className="text-xl text-muted-foreground">
              Tudo que você precisa para dominar foco e concentração
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {specifications.map((spec, index) => (
              <div 
                key={index}
                data-testid={`spec-item-${index}`}
                className="flex items-start gap-4 p-4"
              >
                <div className="flex-shrink-0">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <p className="text-lg text-foreground font-medium">
                  {spec}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-primary/5 rounded-lg border border-primary/20">
            <div className="flex items-start gap-4">
              <Users className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Para quem é este e-book?
                </h3>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Perfeito para <span className="font-semibold text-foreground">estudantes</span> que 
                  precisam melhorar o desempenho acadêmico, <span className="font-semibold text-foreground">profissionais</span> que 
                  querem aumentar a produtividade no trabalho, e <span className="font-semibold text-foreground">empreendedores</span> que 
                  buscam otimizar seu tempo e resultados.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary/10 via-background to-accent/5">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <Badge className="bg-destructive/20 text-destructive border-destructive/30 text-base px-4 py-2 mb-6">
            Oferta por tempo limitado
          </Badge>
          
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Comece Hoje Sua Transformação
          </h2>
          
          <p className="text-xl text-muted-foreground mb-8">
            Acesso imediato ao conteúdo completo após a confirmação do pagamento
          </p>

          {/* Final Price Display */}
          <div className="mb-8 p-8 bg-card rounded-lg border border-card-border shadow-lg">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <div>
                <p className="text-xl text-muted-foreground line-through mb-2">
                  R$ 79,90
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-muted-foreground text-xl">Apenas</span>
                  <span className="text-5xl font-extrabold text-accent">
                    R$ 19,90
                  </span>
                </div>
              </div>
              <div className="hidden sm:block w-px h-16 bg-border"></div>
              <div className="text-left">
                <p className="text-sm text-muted-foreground mb-1">Você economiza</p>
                <p className="text-3xl font-bold text-primary">R$ 60,00</p>
              </div>
            </div>
          </div>

          <Button 
            size="lg"
            onClick={handleCheckout}
            data-testid="button-checkout-final"
            className="w-full sm:w-auto bg-accent hover:bg-accent text-accent-foreground px-16 py-7 text-2xl font-bold uppercase shadow-xl hover:shadow-2xl transition-all hover:scale-105 mb-6"
          >
            <Download className="mr-3 h-7 w-7" />
            PAGUE COM O PIX
          </Button>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <span>Pagamento 100% seguro</span>
            </div>
            <div className="hidden sm:block">•</div>
            <div className="flex items-center gap-2">
              <Download className="h-5 w-5 text-primary" />
              <span>Download imediato</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 Foco & Concentração. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
