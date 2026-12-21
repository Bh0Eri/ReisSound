// Incluir apenas casos confirmados, com autorização de uso e sem placas visíveis.
// A imagem WebP deve ficar em public/trabalhos e a URL começar por /trabalhos/.
export type Work = {
  photo: string;
  alt: string;
  model: string;
  problem: string;
  solution: string;
  authorized: true;
  plateVisible: false;
};
const approved: Work[] = [];
export const works = approved.filter(
  (work) => work.authorized && work.plateVisible === false && work.photo.startsWith("/trabalhos/"),
);
