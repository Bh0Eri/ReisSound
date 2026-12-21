import { readFileSync } from "node:fs";
import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactForm } from "@/components/ContactForm";
import { checkPreference, requestLink, saoPauloTime, quickQuote } from "@/lib/whatsapp";
import { pageHead, services, SITE } from "@/lib/loja";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
describe("Atendimento da Reis Sound", () => {
  it("só abre o WhatsApp após o envio do formulário, com o número da loja e o texto integral", () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    render(<ContactForm />);
    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "Diagnóstico de chiados e falhas" },
    });
    fireEvent.change(screen.getByLabelText("Modelo do carro"), {
      target: { value: " Civic & City " },
    });
    fireEvent.change(screen.getByLabelText("Ano"), { target: { value: "2018" } });
    fireEvent.change(screen.getByRole("textbox", { name: /Descrição/ }), {
      target: { value: "Chiado + rádio? #1" },
    });
    expect(open).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: /Continuar/ }));
    expect(open).toHaveBeenCalledOnce();
    const url = new URL(String(open.mock.calls[0]?.[0]));
    expect(url.origin + url.pathname).toBe("https://wa.me/5511989700064");
    expect(url.searchParams.get("text")).toBe(
      "Olá, Reis Sound! Gostaria de pedir um orçamento.\nServiço: Diagnóstico de chiados e falhas\nCarro: Civic & City (2018)\nDescrição: Chiado + rádio? #1",
    );
  });
  it("pede confirmação e omite descrição vazia", () => {
    const data = {
      service: "Vidros elétricos",
      model: "Gol",
      year: "2013",
      problem: " ",
      appointment: { date: "2030-01-07", time: "11:00" },
    };
    const msg = new URL(requestLink(data)).searchParams.get("text");
    expect(msg).toContain("07/01/2030 às 11:00");
    expect(msg).toContain("confirmar a disponibilidade");
    expect(msg).not.toContain("Descrição");
    expect(quickQuote()).toMatch(/^https:\/\/wa\.me\/5511989700064\?text=/);
  });
  it("usa o fuso da loja e recusa domingos, horários passados e fora do expediente", () => {
    expect(saoPauloTime(new Date("2030-01-07T01:15:00Z"))).toEqual({
      date: "2030-01-06",
      time: "22:15",
    });
    const now = { date: "2030-01-05", time: "14:00" };
    const check = (date: string, time: string) => checkPreference({ date, time }, now);
    expect(check("2030-01-05", "13:59")).toBeTruthy();
    expect(check("2030-01-05", "14:01")).toBe("");
    expect(check("2030-01-06", "12:00")).toBeTruthy();
    expect(check("2030-01-07", "08:59")).toBeTruthy();
    expect(check("2030-01-07", "09:00")).toBe("");
    expect(check("2030-01-07", "19:00")).toBeTruthy();
  });
  it("mantém o sitemap sincronizado com as páginas públicas e o domínio canônico", () => {
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    expect([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])).toEqual([
      SITE + "/",
      ...services.map((s) => SITE + "/servicos/" + s.slug),
    ]);
    expect(readFileSync("public/robots.txt", "utf8")).toContain(
      "Sitemap: " + SITE + "/sitemap.xml",
    );
    expect(pageHead("Reis Sound", "Grajaú").links[0]?.href).toBe(SITE + "/");
  });
});
