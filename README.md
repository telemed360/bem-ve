# BemVê — site institucional

Landing page da **BemVê** construída em **Next.js 16 (App Router) + TypeScript + Tailwind CSS**.

> Todas as imagens, ícones, fontes e a marca estão **dentro do projeto**.
> O site não carrega nenhum recurso de servidor externo — funciona offline depois do build.

---

## Como rodar

```bash
npm install
npm run dev      # http://localhost:3000
```

Build de produção:

```bash
npm run build
npm start
```

## Deploy

O projeto é 100% estático e roda em qualquer host de Next.js.
Na **Vercel**: importe o repositório e clique em *Deploy* — nenhuma variável de ambiente é necessária.

---

## Onde editar o conteúdo

Praticamente tudo que muda com frequência está em **um único arquivo**:

### `src/lib/site.ts`

| Bloco | O que controla |
| --- | --- |
| `site` | Nome, domínio, e-mail, **WhatsApp**, CNPJ, endereço, diretor técnico |
| `navLinks` | Itens do menu |
| `heroHighlights` | Frases da faixa rolante abaixo do hero |
| `stats` | Números da seção "Quem somos" |
| `plans` | Nome, preço, resumo e benefícios de cada plano |
| `specialties` | Lista de especialidades |
| `network` | Cards da seção "Cobertura" |
| `testimonials` | Depoimentos |
| `faq` | Perguntas e respostas (também alimentam o rich snippet do Google) |

### ⚠️ Antes de publicar, preencha em `src/lib/site.ts`:

1. `site.whatsapp` / `site.whatsappLabel` — número de atendimento (sem ele, os botões de WhatsApp levam para a seção de planos).
2. `site.domain` / `site.url` — confirmar o domínio definitivo (hoje: `www.bemvetelemedicina.com.br`).
3. `site.email`, `site.address`, `site.social` e `site.legal` (razão social, CNPJ, responsável técnico com CRM).
4. Preços dos planos — está a tabela padrão (Individual 44,90 / 54,90 / 64,90 · Casal 79,90 / 89,90 / 99,90 · Familiar 119,90 / 139,90 / 159,90). Confirme com a BemVê.

Já configurados: `site.clinicUrl` (`clinica.bemvetelemedicina.com.br`, botão "Consultório virtual") e os nove
`planGroups[].tiers[].checkoutUrl` (Individual, Casal e Familiar, créditos de 120 a 1.600).

Cada plano abre o `checkoutUrl` quando ele existe; sem `checkoutUrl`, o botão
cai automaticamente no WhatsApp com uma mensagem pronta.

---

## Estrutura

```
src/
├─ app/
│  ├─ layout.tsx              metadados, SEO, fontes locais
│  ├─ page.tsx                montagem das seções + JSON-LD
│  ├─ globals.css             design system (cores, botões, cards)
│  ├─ fonts/                  Plus Jakarta Sans + Saira (.woff2 locais)
│  ├─ icon.png                favicon
│  ├─ apple-icon.png          ícone iOS
│  └─ opengraph-image.png     prévia em redes sociais
├─ components/
│  ├─ LogoMark.tsx            símbolo da marca (PNG, versão colorida/branca)
│  ├─ Logo.tsx                marca + tipografia
│  ├─ Header / Hero / About / HowItWorks / Coverage /
│  │  Specialties / Plans / VisionHealth / Testimonials /
│  │  Faq / FinalCta / Footer / WhatsAppFab
│  ├─ Reveal.tsx              animação de entrada
│  ├─ CountUp.tsx             contador animado
│  └─ illustrations/          ilustrações SVG (celular, consulta, retrato)
└─ lib/site.ts                CONTEÚDO DO SITE
public/
├─ brand/                     logo em PNG (várias versões)
├─ images/mapa-brasil.svg     mapa da cobertura
└─ favicon.ico
```

## Identidade visual

| | |
| --- | --- |
| Verde-água (mão / botões) | `#009B91` (`brand-500`) |
| Coral (coração / "Vê") | `#F26157` (`accent-500`) |
| Verde-escuro ("Bem") | `#054541` (`brand-900`) |
| Título | Plus Jakarta Sans |
| Texto | Plus Jakarta Sans |

Arquivos da marca em `public/brand/` (PNG com fundo transparente):
`logo-full` (vertical, com assinatura), `logo-horizontal` (símbolo + BemVê)
e `logo-mark` (só o símbolo) — cada um em versão colorida e em versão branca
(`-white`, letras pretas viram brancas) para fundos escuros. A logo original está em `brand-src/`. Favicon, ícone iOS e imagens de compartilhamento
ficam em `src/app/` e `public/favicon.ico`.

---

## Acessibilidade e SEO

- HTML semântico, `lang="pt-BR"`, link "pular para o conteúdo".
- Contraste conferido, foco visível, `prefers-reduced-motion` respeitado.
- Metadados Open Graph/Twitter, `sitemap.xml`, `robots.txt`.
- JSON-LD de `MedicalBusiness`, `OfferCatalog` e `FAQPage`.

## Aviso legal

O rodapé e a seção de planos já trazem o texto obrigatório informando que o
serviço **não é plano de saúde** e não substitui atendimento de urgência
presencial, conforme a Resolução CFM nº 2.314/2022. Revise com o seu jurídico
antes de publicar.
