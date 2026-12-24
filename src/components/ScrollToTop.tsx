import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// O React Router troca a página sem mexer na rolagem: quem clicava em "Ler Artigo"
// lá embaixo na home caía no fim do artigo. Toda navegação nova abre no topo; se o
// endereço tiver âncora (/#blog), desce até a seção quando ela aparecer na tela.
// No "voltar" do navegador (POP) sem âncora a rolagem fica por conta do próprio
// navegador; com âncora (inclusive ao abrir /#contato vindo de um artigo) a
// seção só existe depois que o React desenha a home, então descemos daqui.
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType === "POP" && !hash) return;

    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      return;
    }

    const id = decodeURIComponent(hash.slice(1));
    const jump = () =>
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" });
    let tries = 0;
    let settle: ReturnType<typeof setTimeout> | undefined;
    const timer = setInterval(() => {
      const found = !!document.getElementById(id);
      if (found || ++tries > 40) {
        clearInterval(timer);
        jump();
        // O blog carrega os artigos depois e empurra as seções de baixo: ajusta de novo.
        if (found) settle = setTimeout(jump, 700);
      }
    }, 50);
    return () => {
      clearInterval(timer);
      clearTimeout(settle);
    };
  }, [pathname, hash, navigationType]);

  return null;
};

export default ScrollToTop;
