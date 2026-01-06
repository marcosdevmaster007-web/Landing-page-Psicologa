import { MessageCircle, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import psychologistImage from "@/assets/psychologist-portrait.jpg";

const HeroSection = () => {
  const scrollToAbout = () => {
    const element = document.querySelector("#sobre");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center pt-20 md:pt-24 pb-12"
    >
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <p className="text-primary font-body text-sm tracking-widest uppercase mb-4 opacity-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Psicóloga Clínica
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground leading-tight mb-6 opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Cuidar da mente é um ato de{" "}
              <span className="text-primary italic">amor próprio</span>
            </h1>
            <p className="font-body text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0 opacity-0 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              Ofereço um espaço seguro e acolhedor para você explorar suas emoções,
              superar desafios e desenvolver seu potencial. Juntos, construiremos
              o caminho para o seu bem-estar emocional.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start opacity-0 animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <Button asChild size="lg" className="gap-2">
                <a
                  href="https://wa.me/5511999999999?text=Olá! Gostaria de agendar uma consulta."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5" />
                  Agendar Consulta
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={scrollToAbout}
                className="gap-2"
              >
                Saiba Mais
                <ArrowDown className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end opacity-0 animate-fade-in-right" style={{ animationDelay: "0.3s" }}>
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-full h-full rounded-2xl bg-primary/10 -z-10" />
              <div className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl border-2 border-primary/20 -z-10" />
              
              <img
                src={psychologistImage}
                alt="Dra. Ana Silva - Psicóloga Clínica"
                className="w-72 md:w-80 lg:w-96 h-auto rounded-2xl shadow-elevated object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
