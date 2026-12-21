# Reis Sound — site institucional

Site institucional desenvolvido para a **Reis Sound**, cliente do segmento de som e acessórios automotivos em São Paulo. O projeto apresenta os serviços da loja, facilita pedidos de orçamento e solicitações de horário pelo WhatsApp e reúne atalhos para os perfis sociais e as fotos publicadas no Google.

## Links do cliente

- [Site oficial da Reis Sound](https://reissound.com.br/)

- **Instagram:** [@reis.sound](https://www.instagram.com/reis.sound/)
- **Facebook:** [Reis Sound](https://www.facebook.com/reissound/)
- **Google — perfil, localização e fotos:** [Abrir perfil da Reis Sound no Google](https://share.google/fCv7791CADnioPvGk)
- **Google Maps:** [Localização e rota](https://www.google.com/maps/place/Reis+Sound/@-23.7392199,-46.6949247,17z/data=!3m1!4b1!4m6!3m5!1s0x94ce4f167698fdfb:0x519a4236963760f4!8m2!3d-23.7392199!4d-46.6949247!16s%2Fg%2F11fxf581px)
- **WhatsApp:** [Iniciar conversa com a loja](https://wa.me/5511989700064)
- **Telefone:** [(11) 98970-0064](tel:+5511989700064)
- **Endereço:** Rua Benedetto Marcello, 278 — Parque São Paulo, São Paulo - SP, 04843-225
- **Repositório:** [github.com/Bh0Eri/ReisSound](https://github.com/Bh0Eri/ReisSound)

## Sobre o projeto

O site foi pensado para que clientes encontrem rapidamente os serviços e entrem em contato sem precisar ligar. A navegação destaca os serviços automotivos, orçamento e agendamento, além de avaliações, localização e redes sociais. A identidade visual usa a logo fornecida pelo cliente como ícone do site.

O catálogo público de produtos foi retirado conforme solicitado pelo cliente. O foco da página inicial passou a ser a apresentação dos serviços da loja.

## Atendimento

- A Reis Sound é uma loja de som e acessórios automotivos no Grajaú. A página inicial destaca instalações e o diagnóstico de chiados e falhas no áudio do carro. O visitante decide quando enviar a mensagem pelo WhatsApp.
- O formulário de orçamento reúne serviço, modelo, ano e uma descrição opcional. As páginas de serviço selecionam a opção correspondente.
- **Solicitar horário** acrescenta dia e hora à mesma mensagem. A loja confirma a disponibilidade pelo WhatsApp. O site não registra reservas.
- A loja funciona de segunda a sábado, das 9h às 19h, e fecha aos domingos. O formulário rejeita pedidos para datas passadas, domingos e horários fora do expediente no fuso de São Paulo. Os feriados precisam de confirmação.
- Os seis depoimentos do site original continuam disponíveis, com link para o perfil no Google. A seção de localização mostra a fachada da loja, a rota, o mapa e os links sociais.
- Os dados comerciais e os textos das páginas estão em `src/lib/loja.ts`. Mantenha o aviso de feriados, os campos do formulário e os dados estruturados alinhados ao atualizar os horários.

## Galeria

A fachada vem do projeto original. A capa e as imagens dos serviços são ilustrações geradas por IA. Elas não documentam trabalhos de clientes.

Para incluir um trabalho, confirme a autorização e verifique se não há placas ou dados pessoais visíveis. Exporte a imagem em WebP sem metadados de localização para `public/trabalhos/`. Em `src/lib/trabalhos.ts`, acrescente ao conjunto `approved` o caminho da foto, o texto alternativo, o modelo, o problema e a solução confirmada. O tipo exige autorização e ausência de placa visível. A galeria aparece automaticamente na página inicial quando há trabalhos aprovados e carrega as imagens sob demanda.

## Páginas de serviços

As páginas são acessadas pelos seguintes caminhos:

| Serviço | URL relativa |
| --- | --- |
| Som automotivo | `/servicos/som-automotivo-em-sao-paulo` |
| Instalação de alarme | `/servicos/instalacao-de-alarme-em-sao-paulo` |
| Vidros elétricos | `/servicos/vidro-eletrico-em-sao-paulo` |
| Travas elétricas | `/servicos/trava-eletrica-em-sao-paulo` |
| Bateria automotiva | `/servicos/bateria-automotiva-em-sao-paulo` |

Esses caminhos pertencem a https://reissound.com.br e aparecem em `public/sitemap.xml`. Uma página de serviço inexistente devolve HTTP 404.

## Tecnologias

- React 19 e TypeScript
- TanStack Start e TanStack Router
- Vite
- Tailwind CSS
- Lucide React para ícones
- Supabase (integração existente no projeto)

## Executar localmente

### Requisitos

- Node.js compatível com o Vite usado pelo projeto
- npm

### Instalação e desenvolvimento

```bash
npm ci
npm run dev
```

O servidor local informa o endereço para abrir no navegador (normalmente `http://localhost:5173`).

### Compilar para produção

```bash
npm run build
npm run preview
```

A prévia local usa `vite.preview.mjs` para servir os arquivos da pasta `.output/public` e as páginas do Worker Nitro de `.output/server`. Ela é voltada às páginas públicas.

## Configuração

O arquivo `.env.example` lista as variáveis de ambiente usadas pelo projeto. Copie-o para `.env` e preencha as credenciais do Supabase quando for executar as partes que dependem dessa integração.

```bash
cp .env.example .env
```

As URLs das redes sociais já estão configuradas como padrão no site e também constam no `.env.example`:

- `VITE_INSTAGRAM_URL`
- `VITE_FACEBOOK_URL`

## Publicação

A branch de revisão não altera o site oficial. Depois da aprovação e da publicação pelo fluxo de produção, verifique o HTTPS, o telefone e as rotas no domínio. Teste em aparelhos físicos antes de divulgar o link.

- Verifique [robots.txt](https://reissound.com.br/robots.txt) e [sitemap.xml](https://reissound.com.br/sitemap.xml) no domínio. O sitemap deve retornar XML com as seis páginas públicas.
- Na propriedade verificada do [Search Console](https://search.google.com/search-console), envie o sitemap, inspecione as URLs e acompanhe a indexação. Valide o JSON-LD da loja no [Teste de pesquisa aprimorada](https://search.google.com/test/rich-results).
- Confirme com o responsável a inclusão do domínio oficial na ficha da empresa no Google e na bio do Instagram. Valide prazos e garantias antes de anunciá-los.
- A página não registra o formulário nem envia eventos de marketing. Se a loja decidir medir cliques no WhatsApp, conte por caminho de página sem parâmetros, mensagem ou dados do veículo. Um clique não comprova um orçamento ou uma venda.
