import { useEffect, useState, type FormEvent } from "react";
import { CalendarDays, ChevronDown, ClipboardList } from "lucide-react";
import { HOURS, PHONE, NUMBER, quoteOptions, services, optionFor, type Service } from "@/lib/loja";
import { checkPreference, requestLink, saoPauloTime } from "@/lib/whatsapp";
import { WhatsIcon } from "./Workshop";

export function ContactForm({ initial }: { initial?: Service }) {
  const [option, setOption] = useState(initial ? optionFor(initial) : "Som automotivo");
  const [schedule, setSchedule] = useState(false);
  const [today, setToday] = useState("");
  const [error, setError] = useState("");
  const example =
    services.find((s) => optionFor(s) === option)?.example ?? "O som chia quando acelero.";
  useEffect(() => {
    function sync() {
      if (window.location.hash === "#horario") setSchedule(true);
      if (window.location.hash === "#orcamento") setSchedule(false);
      setError("");
      setToday(saoPauloTime().date);
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (key: string) => String(data.get(key) ?? "").trim();
    if (!field("modelo")) {
      setError("Informe o modelo do carro.");
      return;
    }
    const year = field("ano");
    if (Number(year) < 1886 || Number(year) > new Date().getFullYear() + 1) {
      setError("Informe o ano do carro com quatro dígitos.");
      return;
    }
    const appointment = { date: field("dia"), time: field("hora") };
    if (schedule) {
      const reason = checkPreference(appointment);
      if (reason) {
        setError(reason);
        return;
      }
    }
    setError("");
    const url = requestLink({
      service: option,
      model: field("modelo"),
      year,
      problem: field("problema"),
      ...(schedule ? { appointment } : {}),
    });
    window.open(url, "_blank", "noopener,noreferrer");
  }
  return (
    <section className="contact band" id="orcamento" aria-label="Atendimento pelo WhatsApp">
      <span id="horario" className="anchor" />
      <div className="wrap split">
        <div className="contact-copy">
          <p className="kicker">
            <WhatsIcon />
            Atendimento pelo WhatsApp
          </p>
          <h2>{schedule ? "Solicitar horário" : "Pedir orçamento"}</h2>
          <p aria-live="polite">
            {schedule
              ? "O horário escolhido não é uma reserva. A loja confirma a disponibilidade pelo WhatsApp."
              : "Conte o que você quer instalar ou o que está acontecendo com o carro. Se a falha aparece só de vez em quando, diga em que situação."}
          </p>
          {schedule && <p>Segunda a sábado, das 9h às 19h. Em feriados, consulte a loja.</p>}
          <p className="call">
            Prefere ligar? <a href={"tel:+" + NUMBER}>{PHONE}</a>
          </p>
        </div>
        <form className="form" method="post" onSubmit={submit} onChange={() => setError("")}>
          <div className="modes">
            <a
              href="#orcamento"
              aria-current={!schedule ? "true" : undefined}
              onClick={() => setSchedule(false)}
            >
              <ClipboardList />
              Orçamento
            </a>
            <a
              href="#horario"
              aria-current={schedule ? "true" : undefined}
              onClick={() => setSchedule(true)}
            >
              <CalendarDays />
              Solicitar horário
            </a>
          </div>
          <label>
            Serviço
            <span className="select">
              <select name="servico" value={option} onChange={(e) => setOption(e.target.value)}>
                {quoteOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" />
            </span>
          </label>
          <div className="car">
            <label>
              Modelo do carro
              <input
                name="modelo"
                required
                maxLength={90}
                placeholder="Ex. Honda Civic"
                autoComplete="off"
              />
            </label>
            <label>
              Ano
              <input
                name="ano"
                required
                inputMode="numeric"
                pattern="[0-9]{4}"
                title="Use quatro dígitos, como 2018"
                maxLength={4}
                placeholder="2018"
                autoComplete="off"
              />
            </label>
          </div>
          <label>
            Descrição do problema (opcional)
            <textarea name="problema" rows={3} maxLength={500} placeholder={example} />
          </label>
          {schedule && (
            <div className="dates">
              <label>
                Dia preferido
                <input type="date" name="dia" required min={today} />
              </label>
              <label>
                Horário preferido
                <input type="time" name="hora" required min={HOURS.opens} max="18:59" />
              </label>
            </div>
          )}
          {error && <p role="alert">{error}</p>}
          <button className="btn gold" type="submit">
            <WhatsIcon />
            {schedule ? "Solicitar horário no WhatsApp" : "Continuar no WhatsApp"}
          </button>
          <p className="note">Você revisa e envia a mensagem no WhatsApp.</p>
        </form>
      </div>
    </section>
  );
}
