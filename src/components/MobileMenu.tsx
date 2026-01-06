import { useState } from "react";
import { Menu, X, Instagram, MessageCircle, Home, User, Briefcase, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: "Início", href: "#inicio", icon: Home },
    { label: "Sobre Mim", href: "#sobre", icon: User },
    { label: "Serviços", href: "#servicos", icon: Briefcase },
    { label: "Contato", href: "#contato", icon: Phone },
  ];

  const handleClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Menu Button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 md:hidden bg-background/80 backdrop-blur-sm shadow-soft"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Menu"
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-background z-50 transform transition-transform duration-300 ease-out md:hidden shadow-elevated ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full pt-20 pb-8 px-6">
          {/* Logo/Name */}
          <div className="mb-8">
            <h2 className="font-heading text-2xl font-semibold text-foreground">
              Dra. Ana Silva
            </h2>
            <p className="text-sm text-muted-foreground">Psicóloga Clínica</p>
            <p className="text-xs text-muted-foreground mt-1">CRP 00/00000</p>
          </div>

          {/* Navigation */}
          <nav className="flex-1">
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => handleClick(item.href)}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-primary/10 hover:text-primary transition-colors text-left"
                  >
                    <item.icon className="h-5 w-5" />
                    <span className="font-body">{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Links */}
          <div className="border-t border-border pt-6 space-y-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-accent transition-colors"
            >
              <Instagram className="h-5 w-5" />
              <span className="font-body">@dra.anasilva</span>
            </a>
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <MessageCircle className="h-5 w-5" />
              <span className="font-body">Agendar pelo WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;
