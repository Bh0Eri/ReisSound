import { createFileRoute, notFound } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { Header, Buttons, Location, Footer } from "@/components/Workshop";
import { ContactForm } from "@/components/ContactForm";
import { pageHead, services, optionFor } from "@/lib/loja";

export const Route = createFileRoute("/servicos/$slug")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return service;
  },
  head: ({ loaderData: s }) =>
    s
      ? pageHead(
          (s.title ?? s.name) + " no Grajaú, SP | Reis Sound",
          s.description,
          "/servicos/" + s.slug,
          s.image,
        )
      : { meta: [{ name: "robots", content: "noindex" }] },
  component: ServicePage,
});
function ServicePage() {
  const s = Route.useLoaderData();
  return (
    <div className="rs" key={s.slug}>
      <Header />
      <main id="conteudo">
        <section className="wrap service-intro band">
          <div>
            <p className="kicker">
              <MapPin />
              Grajaú · São Paulo, SP
            </p>
            <h1>{s.title ?? s.name}</h1>
            <p className="lead">{s.problem}</p>
            <Buttons service={optionFor(s)} />
          </div>
          <img width="508" height="508" src={"/imagens/" + s.image + ".webp"} alt="" />
        </section>
        <section className="wrap explanations">
          <div>
            <h2>O que define o preço?</h2>
            <p>{s.price}</p>
          </div>
          <div>
            <h2>Como pedir orçamento</h2>
            <p>
              {s.prompt} <a href="#orcamento">Preencha o formulário</a> com modelo e ano e envie
              pelo WhatsApp.
            </p>
          </div>
        </section>
        <ContactForm initial={s} />
        <section id="servicos" className="wrap band other">
          <h2>Outros serviços</h2>
          <div>
            {services
              .filter((item) => item.slug !== s.slug)
              .map((item) => (
                <a key={item.slug} className="btn outline" href={"/servicos/" + item.slug}>
                  {item.name}
                </a>
              ))}
          </div>
        </section>
        <Location />
      </main>
      <Footer />
    </div>
  );
}
