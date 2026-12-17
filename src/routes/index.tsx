import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import heroImage from "@/assets/hero-field.jpg";
import viposaLogo from "@/assets/partners/viposa.png";
import planconFoto from "@/assets/plancon-palestra.jpg";
import planconLogo from "@/assets/plancon-logo.png";
import { faqGeral } from "@/data/conteudo";
import {
  FaqList,
  Fechamento,
  MetodologiaResumo,
  NewEdTechMarca,
  ui,
} from "@/components/brand";

const PLANCON_URL =
  "https://planconvivoemrede.climaedu.com/?utm_source=climaedu&utm_medium=site&utm_content=secao";
const WHATSAPP_URL =
  "https://wa.me/5548991606518?text=" +
  encodeURIComponent("Olá! Vim pelo site da CLIMAEDU e quero saber sobre o PLANCON Vivo em Rede.");

const pagePublished = "2026-04-19";
const pageModified = "2026-12-17";
const title = "CLIMAEDU | Resiliência climática, setor por setor";
const description =
  "Capacitação em resiliência climática para prefeituras e indústrias, a partir do plano de cada organização, com o conhecimento registrado na instituição.";



const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: title,
  url: "https://climaedu.com/",
  datePublished: pagePublished,
  dateModified: pageModified,
  inLanguage: "pt-BR",
  isPartOf: { "@type": "WebSite", name: "CLIMAEDU", url: "https://climaedu.com/" },
  publisher: { "@type": "Organization", name: "NewEdTech", url: "https://climaedu.com/" },
  description,
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow" },
      { name: "dateModified", content: pageModified },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "CLIMAEDU" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "https://climaedu.com/" },
      { property: "og:image", content: "https://climaedu.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: "https://climaedu.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://climaedu.com/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />

      {/* Hero */}
      <header className="relative overflow-hidden bg-background">
        <div
          aria-hidden
          className="absolute inset-y-0 right-0 hidden w-[40%] rounded-l-[999px] border-l-[14px] border-primary-dark bg-cover bg-center md:block"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="container-brand relative py-14 md:py-20">
          <div className="md:max-w-[56%]">
            <p className={ui.eyebrow}>Capacitação para prefeituras e indústrias</p>
            <h1 className="mt-4 text-[clamp(44px,5.8vw,74px)] font-bold leading-[0.97] tracking-[-1.5px] text-primary-dark">
              Resiliência climática, <span className="whitespace-nowrap text-primary">setor por setor</span>
            </h1>
            <p className={ui.lead}>
              A CLIMAEDU capacita equipes de prefeituras e indústrias em resiliência climática.
              Partimos do plano que a organização já tem, como o Plano de Contingência previsto na{" "}
              <a
                href="https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12608.htm"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
              >
                Lei nº 12.608/2012
              </a>{" "}
              ou o plano de emergência da empresa, conectamos as áreas que precisam agir juntas e
              deixamos o conhecimento registrado na instituição.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/demonstracao" className={ui.btn}>
                Conversar com a CLIMAEDU <ArrowRight size={18} />
              </Link>
              <a href="#metodologia" className={ui.btnGhost}>
                Como trabalhamos
              </a>
            </div>
            <NewEdTechMarca className="mt-10" />
          </div>
        </div>
        <div
          aria-hidden
          className="mx-4 mb-8 h-52 rounded-tl-[160px] border-l-[12px] border-primary-dark bg-cover bg-center md:hidden"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
      </header>

      <section id="plancon-vivo-em-rede" className="bg-surface py-16 md:py-20">
        <div className="container-brand grid items-center gap-10 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
          <div>
            <img
              src={planconLogo}
              alt="PLANCON Vivo em Rede"
              className="h-14 w-auto md:h-16"
              loading="lazy"
            />
            <p className={`${ui.eyebrow} mt-6`}>Para municípios de Santa Catarina</p>
            <h2 className={ui.h2}>Seu PLANCON existe. Sua equipe sabe executá-lo?</h2>
            <p className={ui.intro}>
              Capacitação contínua para a Defesa Civil e as secretarias do município, feita a partir
              do plano que vocês já têm.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Cada área aprende o seu papel no plano e como agir em cada nível de alerta",
                "Evidências organizadas para o relatório mensal à Defesa Civil estadual",
                "Troca de equipe ou de gestão não zera o preparo",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-[18px] text-foreground/85">
                  <Check size={22} className="mt-0.5 shrink-0 text-primary" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[16px] text-foreground/70">
              Contratação pela EGEM, individual ou coletiva pelas Associações de Municípios.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={PLANCON_URL} className={ui.btn}>
                Peça a proposta <ArrowRight size={18} />
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={ui.btnGhost}>
                Falar no WhatsApp
              </a>
            </div>
          </div>
          <figure>
            <img
              src={planconFoto}
              alt="Apresentação do PLANCON no evento Municípios Preparados"
              className="aspect-[4/3] w-full rounded-2xl rounded-tl-[120px] border-l-[12px] border-primary-dark object-cover"
              loading="lazy"
            />
            <figcaption className="mt-3 text-[15px] text-foreground/65">
              Evento Municípios Preparados, dezembro de 2026.
            </figcaption>
          </figure>
        </div>
      </section>

      <MetodologiaResumo />

      {/* Para quem */}
      <section className={ui.section}>
        <div className="container-brand">
          <p className={ui.eyebrow}>Para quem</p>
          <h2 className={ui.h2}>Onde há um plano para colocar em prática</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div className="group rounded-2xl bg-primary p-7 text-white md:p-9">
              <p className="text-[15px] font-bold uppercase tracking-[0.12em] text-white/75">
                Poder público
              </p>
              <h3 className="mt-3 text-[30px] font-bold leading-tight text-white">
                Toda a prefeitura, não só a Defesa Civil
              </h3>
              <p className="mt-3 text-[18px] text-white/85">
                Cada secretaria tem um papel no Plano de Contingência. Capacitamos cada uma a partir
                do plano do próprio município.
              </p>
              <p className="mt-3 text-[16px] text-white/75">
                Segundo a{" "}
                <a href="https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12608.htm" target="_blank" rel="noopener noreferrer" className="underline decoration-white/50 underline-offset-4 hover:decoration-white">Lei nº 12.608/2012</a>, reduzir os riscos de desastre é dever da União, dos
                estados e dos municípios.
              </p>
              <Link
                to="/orgaos-publicos"
                className="mt-6 inline-flex items-center gap-2 text-[17px] font-bold text-white no-underline"
              >
                Conheça a metodologia completa{" "}
                <ArrowRight size={17} className="transition group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="group rounded-2xl bg-surface p-7 md:p-9">
              <p className={ui.eyebrow}>Indústria</p>
              <h3 className="mt-3 text-[26px] font-bold leading-tight text-primary-dark">
                Preparação para auditorias e certificações
              </h3>
              <div className="mt-5 flex items-center gap-4">
                <img src={viposaLogo} alt="VIPOSA" className="h-10 w-auto" loading="lazy" />
                <p className="text-[16px] text-foreground/75">Projeto piloto com a VIPOSA</p>
              </div>
              <p className="mt-4 text-[16px] text-foreground/75">
                Com base em referências como a{" "}
                <a href="https://www.iso.org/standard/14001" target="_blank" rel="noopener noreferrer" className="underline decoration-primary/40 underline-offset-4 hover:decoration-primary">ISO 14001</a> (gestão ambiental) e a{" "}
                <a href="https://www.iso.org/standard/63787.html" target="_blank" rel="noopener noreferrer" className="underline decoration-primary/40 underline-offset-4 hover:decoration-primary">ISO 45001</a> (saúde e segurança
                ocupacional).
              </p>
              <Link
                to="/empresas"
                className="mt-6 inline-flex items-center gap-2 text-[17px] font-bold text-terracotta no-underline"
              >
                CLIMAEDU para a indústria{" "}
                <ArrowRight size={17} className="transition group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
          <p className="mt-6 text-[15px] text-foreground/70">
            Fontes:{" "}
            {[
              { href: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12608.htm", label: "Lei nº 12.608/2012 (Planalto)" },
              { href: "https://www.iso.org/standard/14001", label: "ISO 14001" },
              { href: "https://www.iso.org/standard/63787.html", label: "ISO 45001" },
            ].map((f, i, all) => (
              <span key={f.href}>
                <a
                  href={f.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
                >
                  {f.label}
                </a>
                {i < all.length - 1 ? " · " : ""}
              </span>
            ))}
          </p>
        </div>
      </section>

      <FaqList items={faqGeral} surface />

      <Fechamento
        title="Vamos conversar sobre os planos da sua organização?"
        text="Conte o seu contexto. Mostramos como seria esse caminho na sua organização, sem pedir documentos internos para começar."
      />
    </>
  );
}
