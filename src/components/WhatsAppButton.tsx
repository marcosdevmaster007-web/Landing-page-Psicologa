import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/5511999999999?text=Olá! Gostaria de agendar uma consulta."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full  text-primary-foreground shadow-elevated hover:scale-110 transition-transform duration-300 animate-pulse-soft"
      aria-label="Contato via WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />

      <img width="60" height="60" src="https://img.icons8.com/color/60/whatsapp--v1.png" alt="whatsapp--v1" />
    </a>
  );
};

export default WhatsAppButton;
