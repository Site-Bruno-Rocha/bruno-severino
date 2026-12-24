import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// O React Router troca a página sem mexer na rolagem: quem clicava em "Ler Artigo"
// lá embaixo na home caía no fim do artigo. Toda navegação nova abre no topo; se o
// endereço tiver âncora (/#blog), desce até a seção quando ela aparecer na tela.
// No "voltar" do navegador (POP) a rolagem fica por conta do próprio navegador.
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType === "POP") return;

    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      return;
    }

    let tries = 0;
    const timer = setInterval(() => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target || ++tries > 40) {
        clearInterval(timer);
        target?.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" });
      }
    }, 50);
    return () => clearInterval(timer);
  }, [pathname, hash, navigationType]);

  return null;
};

export default ScrollToTop;
