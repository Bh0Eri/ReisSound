import { HOURS, NUMBER } from "./loja";

export function whatsApp(message: string) {
  return "https://wa.me/" + NUMBER + "?text=" + encodeURIComponent(message);
}
export function quickQuote(service?: string) {
  return whatsApp(
    "Olá, Reis Sound! Gostaria de pedir um orçamento" +
      (service ? " para " + service.toLowerCase() : "") +
      ".\n" +
      (service ? "" : "Serviço: \n") +
      "Modelo e ano do carro: ",
  );
}

export type Preference = { date: string; time: string };
type Request = {
  service: string;
  model: string;
  year: string;
  problem: string;
  appointment?: Preference;
};
export function requestLink({ service, model, year, problem, appointment }: Request) {
  const lines = [
    appointment
      ? "Olá, Reis Sound! Gostaria de solicitar um horário."
      : "Olá, Reis Sound! Gostaria de pedir um orçamento.",
    "Serviço: " + service,
    "Carro: " + model.trim() + " (" + year.trim() + ")",
  ];
  if (problem.trim()) lines.push("Descrição: " + problem.trim());
  if (appointment)
    lines.push(
      "Preferência: " +
        appointment.date.split("-").reverse().join("/") +
        " às " +
        appointment.time +
        ".",
      "Podem confirmar a disponibilidade?",
    );
  return whatsApp(lines.join("\n"));
}

export function saoPauloTime(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((part) => part.type === type)?.value;
  return {
    date: [get("year"), get("month"), get("day")].join("-"),
    time: get("hour") + ":" + get("minute"),
  };
}

export function checkPreference({ date, time }: Preference, now = saoPauloTime()) {
  if (date < now.date || (date === now.date && time <= now.time))
    return "Escolha um dia e horário futuros, no horário de São Paulo.";
  if (new Date(date + "T12:00:00Z").getUTCDay() === 0)
    return "A loja fecha aos domingos. Escolha um dia de segunda a sábado.";
  if (time < HOURS.opens || time >= HOURS.closes)
    return "Escolha um horário a partir das 9h e antes das 19h.";
  return "";
}
