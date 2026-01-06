import { Brain, Users, Heart, Sparkles, Baby, Briefcase } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const ServicesSection = () => {
  const services = [
    {
      icon: Brain,
      title: "Terapia Individual",
      description:
        "Sessões personalizadas para trabalhar ansiedade, depressão, autoestima e desenvolvimento pessoal.",
    },
    {
      icon: Users,
      title: "Terapia de Casal",
      description:
        "Apoio para melhorar a comunicação, resolver conflitos e fortalecer o relacionamento.",
    },
    {
      icon: Heart,
      title: "Saúde Emocional",
      description:
        "Tratamento para transtornos de ansiedade, síndrome do pânico e estresse pós-traumático.",
    },
    {
      icon: Sparkles,
      title: "Autoconhecimento",
      description:
        "Processo terapêutico focado em descobrir seu potencial e desenvolver habilidades emocionais.",
    },
    {
      icon: Baby,
      title: "Orientação Parental",
      description:
        "Suporte para pais que buscam melhorar a relação com os filhos e a dinâmica familiar.",
    },
    {
      icon: Briefcase,
      title: "Carreira e Trabalho",
      description:
        "Orientação profissional, gestão de estresse no trabalho e síndrome de burnout.",
    },
  ];

  return (
    <section id="servicos" className="py-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-primary font-body text-sm tracking-widest uppercase mb-4">
            Áreas de Atuação
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-4">
            Como posso te ajudar
          </h2>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto">
            Ofereço atendimento presencial e online, adaptando as técnicas
            terapêuticas às suas necessidades específicas.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="group border-border bg-card hover:shadow-medium transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <service.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
