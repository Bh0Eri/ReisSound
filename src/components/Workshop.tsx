import { useState, useRef } from "react";
import {
  CalendarDays,
  Clock3,
  Facebook,
  Instagram,
  MapPin,
  Menu,
  Phone,
  X,
  Images,
} from "lucide-react";
import {
  ADDRESS,
  DIRECTIONS,
  external,
  FACEBOOK,
  INSTAGRAM,
  MAP,
  NUMBER,
  PHONE,
  PHOTOS,
} from "@/lib/loja";
import { quickQuote } from "@/lib/whatsapp";
import { ThemeToggle } from "./ThemeToggle";
import { Logo } from "./Logo";
import { works } from "@/lib/trabalhos";

export function WhatsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="22" height="22">
      <path
        fillRule="evenodd"
        d="M12.06 1a10.87 10.87 0 0 0-9.44 16.27L1 23l5.9-1.55A10.91 10.91 0 1 0 12.06 1Zm0 1.86a9.05 9.05 0 1 1-4.59 16.86l-.33-.2-3.5.92.94-3.41-.22-.35a9.05 9.05 0 0 1 7.7-13.82Zm-4.1 4.06c-.21 0-.54.08-.83.39-.28.3-1.08 1.05-1.08 2.56 0 1.52 1.11 2.98 1.26 3.19.15.2 2.17 3.33 5.27 4.67 2.57 1.11 3.1.89 3.67.83.56-.05 1.81-.74 2.06-1.46.26-.72.26-1.33.18-1.46-.07-.13-.28-.2-.59-.36-.31-.16-1.82-.9-2.11-1-.29-.1-.49-.15-.7.16-.2.31-.8 1-1 1.2-.18.2-.36.23-.67.08-.3-.16-1.29-.48-2.46-1.52-.91-.81-1.53-1.82-1.72-2.13-.18-.3-.02-.47.14-.62.14-.14.31-.36.46-.54.16-.18.21-.3.31-.51.1-.21.05-.39-.03-.54-.07-.16-.67-1.68-.95-2.3-.2-.5-.44-.62-.68-.63Z"
      />
    </svg>
  );
}

export function Header({ home = false }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const nav = [
    ["Início", "inicio"],
    ["Serviços", "servicos"],
    ["Orçamento", "orcamento"],
    ...(works.length ? [["Galeria", "galeria"]] : []),
    ["Avaliações", "avaliacoes"],
    ["Localização", "localizacao"],
  ];
  return (
    <header
      className="mast"
      id="inicio"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div className="wrap bar">
        <Logo />
        <button
          type="button"
          ref={menuButton}
          id="menuButton"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" aria-label="Principal" className={open ? "open" : ""}>
          {nav.map(([label, id]) => (
            <a
              key={id}
              href={(home || id === "orcamento" ? "" : "/") + "#" + id}
              aria-current={(home ? id === "inicio" : id === "servicos") ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
          <div className="mobile-theme">
            <ThemeToggle />
            Tema do site
          </div>
        </nav>
        <div className="actions">
          <ThemeToggle />
          <a className="btn calendar" href="#horario" onClick={() => setOpen(false)}>
            <CalendarDays />
            Solicitar horário
          </a>
        </div>
      </div>
    </header>
  );
}

export function Buttons({ service }: { service?: string }) {
  return (
    <div className="buttons">
      <a href={quickQuote(service)} {...external} className="btn gold">
        <WhatsIcon />
        Pedir orçamento no WhatsApp
      </a>
      <a href={DIRECTIONS} {...external} className="btn outline">
        <MapPin />
        Como chegar
      </a>
    </div>
  );
}

export function Gallery() {
  if (!works.length) return null;
  return (
    <section id="galeria" className="wrap band">
      <h2>Trabalhos da Reis Sound</h2>
      <div className="cases">
        {works.map((work) => (
          <figure key={work.photo}>
            <img
              src={work.photo}
              alt={work.alt}
              loading="lazy"
              decoding="async"
              width="800"
              height="600"
            />
            <figcaption>
              <h3>{work.model}</h3>
              <p>
                <b>Problema</b> {work.problem}
              </p>
              <p>
                <b>Solução</b> {work.solution}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Location() {
  return (
    <section id="localizacao" className="location band">
      {!works.length && <span className="anchor" id="galeria" />}
      <div className="wrap">
        <h2>Visite a Reis Sound</h2>
        <div className="visit">
          <div>
            <address>
              <MapPin />
              <span>
                <b>{ADDRESS}</b>
                <br />
                Parque São Paulo · Grajaú
                <br />
                São Paulo, SP · 04843-225
              </span>
            </address>
            <p>
              <Clock3 />
              <span>
                <b>Segunda a sábado, das 9h às 19h</b>
                <br />
                Domingo fechado. Em feriados, confirme o horário com a loja.
              </span>
            </p>
            <a href={"tel:+" + NUMBER}>
              <Phone />
              {PHONE}
            </a>
            <a className="btn gold" href={DIRECTIONS} {...external}>
              <MapPin />
              Como chegar
            </a>
          </div>
          <img
            className="shop"
            src="/imagens/loja.webp"
            width="600"
            height="600"
            alt="Fachada amarela da Reis Sound no número 278"
            loading="lazy"
            decoding="async"
          />
          <iframe
            title="Localização da Reis Sound no Google Maps"
            loading="lazy"
            src={MAP}
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div className="social">
          <a href={PHOTOS} {...external}>
            <Images />
            Fotos no Google
          </a>
          <a href={INSTAGRAM} {...external}>
            <Instagram />
            @reis.sound
          </a>
          <a href={FACEBOOK} {...external}>
            <Facebook />
            Facebook
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <Logo />
        <a href="#servicos">Serviços</a>
        <a href="#orcamento">Orçamento</a>
        <a href="#horario">Solicitar horário</a>
        <a {...external} href={"https://wa.me/" + NUMBER}>
          <WhatsIcon />
          WhatsApp
        </a>
      </div>
    </footer>
  );
}
