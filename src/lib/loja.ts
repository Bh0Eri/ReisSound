export const SITE = "https://reissound.com.br";
export const NUMBER = "5511989700064";
export const PHONE = "(11) 98970-0064";
export const ADDRESS = "Rua Benedetto Marcello, 278";
export const HOURS = { opens: "09:00", closes: "19:00" };
export const LOCATION = { latitude: -23.7392199, longitude: -46.6949247 };
const point = [LOCATION.latitude, LOCATION.longitude].join(",");
export const DIRECTIONS = "https://www.google.com/maps/dir/?api=1&destination=" + point;
export const MAP = "https://www.google.com/maps?q=" + point + "&output=embed";
export const GOOGLE =
  "https://www.google.com/maps/place/Reis+Sound/@-23.7392199,-46.6949247,17z/data=!3m1!4b1!4m6!3m5!1s0x94ce4f167698fdfb:0x519a4236963760f4!8m2!3d-23.7392199!4d-46.6949247!16s%2Fg%2F11fxf581px";
export const PHOTOS = "https://share.google/fCv7791CADnioPvGk";
export const INSTAGRAM =
  import.meta.env["VITE_INSTAGRAM_URL"] || "https://www.instagram.com/reis.sound/";
export const FACEBOOK =
  import.meta.env["VITE_FACEBOOK_URL"] || "https://www.facebook.com/reissound/";
export const external = { target: "_blank", rel: "noopener noreferrer" };

const store = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  "@id": SITE + "/#loja",
  name: "Reis Sound",
  description: "Loja de som e acessórios automotivos no Grajaú, em São Paulo.",
  telephone: "+" + NUMBER,
  url: SITE + "/",
  image: SITE + "/imagens/loja.webp",
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS,
    addressLocality: "São Paulo",
    addressRegion: "SP",
    postalCode: "04843-225",
    addressCountry: "BR",
  },
  geo: { "@type": "GeoCoordinates", ...LOCATION },
  hasMap: GOOGLE,
  sameAs: [INSTAGRAM, FACEBOOK],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      ...HOURS,
    },
  ],
};

export function pageHead(title: string, description: string, path = "/", image = "som") {
  const url = SITE + path;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:image", content: SITE + "/imagens/" + image + ".webp" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts:
      path === "/"
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify(store).replace(/</g, "\\u003c"),
            },
          ]
        : [],
  };
}

export const services = [
  {
    slug: "som-automotivo-em-sao-paulo",
    name: "Som automotivo",
    image: "multimidia",
    description:
      "Instalação de multimídia, alto-falantes, módulos e subwoofer no Grajaú, São Paulo. Diagnóstico de chiados e falhas no som do carro.",
    problem:
      "O som chia quando você acelera, corta em volume alto ou só toca de um lado? Investigamos a origem da falha. Também instalamos centrais multimídia, alto-falantes, módulos e subwoofers.",
    price:
      "Para uma instalação, conferimos os encaixes no painel e nas portas, as conexões e a potência dos equipamentos. Se houver ruído, avaliamos os cabos, a alimentação e o aterramento antes de indicar uma troca.",
    prompt:
      "Diga o que já está instalado e quando o ruído aparece. Para um upgrade, conte se busca mais graves, vozes mais nítidas ou uma nova central.",
    example: "O som chia quando acelero, mesmo com o volume baixo.",
  },
  {
    slug: "instalacao-de-alarme-em-sao-paulo",
    name: "Alarmes",
    title: "Instalação de alarme automotivo",
    image: "alarme",
    description:
      "Instalação e manutenção de alarmes automotivos no Grajaú, SP. Avaliação de controle, sensores e integração com as travas do carro.",
    problem:
      "Instalamos alarmes e avaliamos disparos sem motivo, controles que deixam de responder e falhas ao armar ou desarmar o sistema.",
    price:
      "Precisamos identificar o alarme, conferir os sensores e verificar como o sistema se comunica com as travas e a chave original. Esses detalhes definem as peças e a mão de obra.",
    prompt:
      "Conte se já existe alarme e se o defeito ocorre com todos os controles. Para uma instalação, informe se o carro já tem travas elétricas.",
    example: "O alarme dispara sozinho depois que tranco o carro.",
  },
  {
    slug: "vidro-eletrico-em-sao-paulo",
    name: "Vidros elétricos",
    image: "vidro",
    description:
      "Instalação e conserto de vidro elétrico no Grajaú, SP. Avaliação de botões e máquinas de vidro para quem está com o vidro lento ou travado.",
    problem:
      "O vidro sobe devagar, faz barulho ou parou no meio do caminho? Instalamos vidros elétricos e fazemos reparos em botões e máquinas de vidro.",
    price:
      "Verificamos se o comando chega ao motor e se o mecanismo está preso ou desgastado. Um defeito no botão pode dar o mesmo sinal de uma falha na máquina.",
    prompt:
      "Indique a porta afetada, se o motor faz algum barulho e se o vidro responde ao comando do motorista.",
    example: "O vidro do passageiro desce, mas não sobe pelo botão da porta.",
  },
  {
    slug: "trava-eletrica-em-sao-paulo",
    name: "Travas elétricas",
    image: "trava",
    description:
      "Instalação de travamento central e manutenção de travas elétricas no Grajaú, SP. Atendimento para falhas em uma ou mais portas.",
    problem:
      "Fazemos instalações de travamento central e avaliamos portas que não travam, destravam sozinhas ou só funcionam com a chave.",
    price:
      "Testamos o comando, o atuador e as conexões da porta. A quantidade de portas afetadas e a integração com o alarme influenciam o orçamento.",
    prompt:
      "Informe quais portas apresentam a falha e se ela ocorre pelo controle, pela chave ou pelo botão interno.",
    example: "A porta traseira direita não trava pelo controle.",
  },
  {
    slug: "bateria-automotiva-em-sao-paulo",
    name: "Baterias",
    title: "Bateria automotiva",
    image: "bateria",
    description:
      "Teste, venda e troca de bateria automotiva no Grajaú, São Paulo. Consulte a bateria compatível com o modelo e o ano do seu carro.",
    problem:
      "Se a partida ficou lenta ou a bateria descarrega com frequência, fazemos o teste da bateria e verificamos se há necessidade de troca. Também vendemos e instalamos baterias.",
    price:
      "Conferimos o resultado do teste, a capacidade indicada para o carro, as dimensões do alojamento e a posição dos polos. Carros com sistema start-stop podem exigir uma bateria específica.",
    prompt:
      "Informe a motorização, se o carro tem start-stop e há quanto tempo percebe a dificuldade na partida.",
    example: "A partida está lenta de manhã. Meu carro tem motor 1.6.",
  },
];
export type Service = (typeof services)[number];
export const quoteOptions = [
  "Som automotivo",
  "Diagnóstico de falhas no som",
  "Instalação de alarme",
  "Vidros elétricos",
  "Travas elétricas",
  "Baterias",
];
export function optionFor(service: Service) {
  return service.image === "alarme" ? "Instalação de alarme" : service.name;
}
