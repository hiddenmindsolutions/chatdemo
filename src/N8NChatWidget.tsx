import { useEffect } from "react";

declare global {
  interface Window {
    ChatWidgetConfig?: any;
  }
}

const N8nChatWidget = () => {
  useEffect(() => {
    // Inject widget script dynamically
    const script = document.createElement("script");
    script.src =
      "https://cdn.jsdelivr.net/gh/WayneSimpson/n8n-chatbot-template@ba944c3/chat-widget.js";
    script.async = true;

    // Add widget config BEFORE script loads
    window.ChatWidgetConfig = {
      webhook: {
        url: "https://n8n.propwiseai.in/webhook/f406671e-c954-4691-b39a-66c90aa2f103/chat",
        route: "general",
      },
      branding: {
        // logo: "https://yourdomain.com/logo.png",
        name: "EquiNest Capital",
        welcomeText: "Hi 👋, how can we help?",
        responseTimeText: "We typically respond right away",
      },
      style: {
        primaryColor: "#854fff",
        secondaryColor: "#6b3fd4",
        position: "right", // left or right
        backgroundColor: "#ffffff",
        fontColor: "#333333",
      },
    };

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return null; // Nothing visible in React tree
};

export default N8nChatWidget;
