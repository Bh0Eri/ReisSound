import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Star, Plus, Minus } from "lucide-react";
import { Header, Buttons, Gallery, Location, Footer } from "@/components/Workshop";
import { ContactForm } from "@/components/ContactForm";
import { external, GOOGLE, pageHead, services } from "@/lib/loja";
import { reviews } from "@/lib/reviews";

function Stars() {
  return (
    <span className="stars" role="img" aria-label="5 estrelas">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} aria-hidden="true" fill="currentColor" />
      ))}
    </span>
  );
}

function Reviews() {
  const [expanded, setExpanded] = useState(false);
  return (
    <section className="wrap band reviews" id="avaliacoes">
      <div className="row">
        <h2>Avaliações de clientes</h2>
        <a href={GOOGLE} {...external}>
          Ver e avaliar no Google
        </a>
      </div>
      <div className="testimonials" id="depoimentos">
        {reviews.slice(0, expanded ? reviews.length : 3).map((r) => (
          <blockquote key={r.date + r.n}>
            <Stars />
            <p>“{r.t}”</p>
            <footer>
              <strong>{r.n}</strong>
              {r.date}
            </footer>
          </blockquote>
        ))}
      </div>
      <button
        className="btn outline"
        type="button"
        aria-expanded={expanded}
        aria-controls="depoimentos"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? <Minus /> : <Plus />}
        {expanded ? "Mostrar menos" : "Ver mais avaliações"}
      </button>
    </section>
  );
}

function Home() {
  return (
    <div className="rs">
      <Header home />
      <main id="conteudo">
        <section className="hero" aria-labelledby="headline">
          <picture>
            <source media="(max-width: 700px)" srcSet="/imagens/som-mobile.webp" />
            <source media="(max-width: 1150px)" srcSet="/imagens/som-medio.webp" />
            <img src="/imagens/som.webp" alt="" fetchPriority="high" width="1923" height="818" />
          </picture>
          <div className="wrap">
            <p className="kicker">
              <MapPin />
              Zona Sul de São Paulo
            </p>
            <h1 id="headline">
              Som e acessórios
              <br />
              automotivos
              <br />
              <span>no Grajaú</span>
            </h1>
            <p className="lead">
              Instalamos som, multimídia e alarmes. Também identificamos chiados e falhas no áudio
              do carro.
            </p>
            <Buttons />
            <a className="rating" href={GOOGLE} {...external}>
              <Stars />
              <span>Avaliações no Google</span>
            </a>
          </div>
        </section>
        <section className="services wrap" id="servicos">
          <h2>
            <i aria-hidden="true" />
            Nossos serviços
          </h2>
          <div className="tiles">
            {services.map((s) => (
              <a key={s.slug} href={"/servicos/" + s.slug}>
                <img
                  width="508"
                  height="508"
                  decoding="async"
                  alt=""
                  src={"/imagens/" + s.image + ".webp"}
                />
                <h3>{s.name}</h3>
                <span>Ver serviço</span>
              </a>
            ))}
          </div>
        </section>
        <ContactForm />
        <Gallery />
        <Reviews />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Som e acessórios automotivos no Grajaú, SP | Reis Sound",
      "Instalação de som e acessórios automotivos no Grajaú, em São Paulo. Multimídia, alarmes e diagnóstico de chiados no som. Peça um orçamento pelo WhatsApp.",
    ),
  component: Home,
});
