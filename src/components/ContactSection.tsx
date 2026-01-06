import { MapPin, Phone, Mail, Clock, Instagram, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactSection = () => {
  const contactInfo = [
    {
      icon: MapPin,
      label: "Endereço",
      value: "Av. Paulista, 1000 - Sala 501\nBela Vista, São Paulo - SP",
    },
    {
      icon: Phone,
      label: "Telefone",
      value: "(11) 99999-9999",
    },
    {
      icon: Mail,
      label: "E-mail",
      value: "contato@draanasilva.com.br",
    },
    {
      icon: Clock,
      label: "Horário de Atendimento",
      value: "Segunda a Sexta: 8h às 20h\nSábado: 8h às 14h",
    },
  ];

  return (
    <section id="contato" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Info */}
          <div>
            <p className="text-primary font-body text-sm tracking-widest uppercase mb-4">
              Contato
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-6">
              Vamos conversar?
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              Entre em contato para agendar sua primeira consulta ou tirar
              dúvidas. Estou aqui para ajudar você a dar o primeiro passo em
              direção ao seu bem-estar.
            </p>

            {/* Contact Info Grid */}
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-body font-medium text-foreground text-sm">
                      {item.label}
                    </p>
                    <p className="font-body text-sm text-muted-foreground whitespace-pre-line">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <Button asChild variant="outline" className="gap-2">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram className="h-5 w-5" />
                  @dra.anasilva
                </a>
              </Button>
              <Button asChild className="gap-2">
                <a
                  href="https://wa.me/5511999999999?text=Olá! Gostaria de agendar uma consulta."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>

          {/* Map Placeholder / CTA Card */}
          <div className="bg-background rounded-2xl p-8 shadow-soft flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
              <MessageCircle className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-heading text-2xl font-semibold text-foreground mb-4">
              Primeira consulta com <span className="text-primary">20% OFF</span>
            </h3>
            <p className="font-body text-muted-foreground mb-6 max-w-sm">
              Agende sua primeira sessão e dê o primeiro passo para uma vida mais
              equilibrada e feliz.
            </p>
            <Button asChild size="lg" className="gap-2 w-full sm:w-auto">
              <a
                href="https://wa.me/5511999999999?text=Olá! Gostaria de agendar uma consulta com o desconto de primeira sessão."
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-5 w-5" />
                Quero Agendar
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
