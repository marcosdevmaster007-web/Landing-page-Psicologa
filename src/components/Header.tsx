import { Instagram, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const scrollTo = (id: string) => {
    const element = document.querySelector(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="hidden md:block fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div>
          <h1 className="font-heading text-xl font-semibold text-foreground">
            Dra. Ana Silva
          </h1>
          <p className="text-xs text-muted-foreground">Psicóloga Clínica • CRP 00/00000</p>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-8">
          <button
            onClick={() => scrollTo("#inicio")}
            className="font-body text-sm text-foreground hover:text-primary transition-colors"
          >
            Início
          </button>
          <button
            onClick={() => scrollTo("#sobre")}
            className="font-body text-sm text-foreground hover:text-primary transition-colors"
          >
            Sobre Mim
          </button>
          <button
            onClick={() => scrollTo("#servicos")}
            className="font-body text-sm text-foreground hover:text-primary transition-colors"
          >
            Serviços
          </button>
          <button
            onClick={() => scrollTo("#contato")}
            className="font-body text-sm text-foreground hover:text-primary transition-colors"
          >
            Contato
          </button>
        </nav>

        {/* Social & CTA */}
        <div className="flex items-center gap-4">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground hover:text-primary transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="h-5 w-5" />
          </a>
          <Button asChild size="sm" className="gap-2">
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4" />
              Agendar
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
