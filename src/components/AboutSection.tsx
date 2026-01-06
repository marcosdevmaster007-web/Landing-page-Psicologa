import { GraduationCap, Heart, Shield, Clock } from "lucide-react";
import officeImage from "@/assets/therapy-office.jpg";

const AboutSection = () => {
  const highlights = [
    {
      icon: GraduationCap,
      title: "Formação Sólida",
      description: "Especialização em Terapia Cognitivo-Comportamental",
    },
    {
      icon: Heart,
      title: "Atendimento Humanizado",
      description: "Escuta ativa e empática para cada paciente",
    },
    {
      icon: Shield,
      title: "Sigilo Absoluto",
      description: "Ética e confidencialidade em primeiro lugar",
    },
    {
      icon: Clock,
      title: "+10 Anos",
      description: "Experiência em psicologia clínica",
    },
  ];

  return (
    <section id="sobre" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <img
              src={officeImage}
              alt="Consultório de Psicologia"
              className="w-full h-80 lg:h-[480px] object-cover rounded-2xl shadow-medium"
            />
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-elevated hidden md:block">
              <p className="font-heading text-4xl font-bold">+500</p>
              <p className="font-body text-sm opacity-90">Vidas transformadas</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-primary font-body text-sm tracking-widest uppercase mb-4">
              Sobre Mim
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-6">
              Olá, sou a Ana Silva
            </h2>
            <div className="space-y-4 text-muted-foreground font-body leading-relaxed mb-8">
              <p>
                Sou psicóloga clínica formada pela Universidade de São Paulo, com
                especialização em Terapia Cognitivo-Comportamental. Há mais de 10
                anos dedico minha carreira a ajudar pessoas a encontrarem equilíbrio
                emocional e qualidade de vida.
              </p>
              <p>
                Acredito que cada pessoa é única e merece um atendimento
                personalizado, respeitando sua história, valores e objetivos. Meu
                compromisso é criar um ambiente seguro onde você possa se expressar
                livremente e trabalhar suas questões com acolhimento e profissionalismo.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="p-4 bg-background rounded-xl shadow-soft"
                >
                  <item.icon className="h-6 w-6 text-primary mb-2" />
                  <h3 className="font-body font-medium text-foreground text-sm">
                    {item.title}
                  </h3>
                  <p className="font-body text-xs text-muted-foreground mt-1">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
