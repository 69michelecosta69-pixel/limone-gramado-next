import Image from "next/image";
import { salesLocationNames } from "@/lib/company";

const bottleSize = "500 ml";

const flavors = [
  {
    name: "Limoncello",
    profile: "Licor artesanal de limão",
    abv: "30% vol.",
    image: "/assets/limoncello-500ml-catalogo.png",
    alt: "Garrafa de Limoncello Limone Gramado de 500 ml",
    description:
      "O frescor do limão selecionado em um licor inspirado na tradição italiana. Produzido em pequenos lotes, é ideal bem gelado, como digestivo ou em drinks leves.",
  },
  {
    name: "Arancello",
    profile: "Licor artesanal de laranja",
    abv: "30% vol.",
    image: "/assets/arancello-catalogo.png",
    alt: "Garrafa de Arancello Limone Gramado com laranjas e o rótulo da marca",
    description:
      "O aroma da laranja selecionada em um licor artesanal de perfil cítrico. Feito em pequenos lotes, combina com um brinde bem gelado ou com drinks à base de frutas.",
  },
  {
    name: "Mandarincello",
    profile: "Licor artesanal de tangerina",
    abv: "30% vol.",
    image: "/assets/mandarincello-500ml-catalogo.png",
    alt: "Garrafa de Mandarincello Limone Gramado de 500 ml com uma tangerina",
    description:
      "O perfume doce e cítrico da tangerina, em um licor macio e luminoso. Feito artesanalmente em pequenos lotes em Gramado, o Mandarincello é a versão mais delicada da nossa família cítrica — refrescante bem gelado, perfeito como digestivo ou base para drinks leves.",
  },
  {
    name: "Maçã com Canela",
    profile: "Licor artesanal de maçã e canela",
    abv: "25% vol.",
    image: "/assets/maca-com-canela-catalogo.jpg",
    alt: "Garrafa de Maçã com Canela Limone Gramado com maçãs e canela em pau",
    description:
      "Maçã madura e canela em equilíbrio: um licor quente e acolhedor, com o clima da Serra Gaúcha em cada gole. Artesanal, em pequenos lotes, é o sabor das noites frias de Gramado — sirva bem gelado, após a refeição, ou como toque especial em sobremesas.",
  },
];

export default function ProductSection() {
  return (
    <section id="produto" className="section-spacing">
      <div className="container-limone grid items-center gap-8 md:grid-cols-[1fr_1.1fr]">
        <figure className="surface-card mx-auto w-full max-w-[450px] overflow-hidden p-2 shadow-[0_22px_42px_rgba(0,0,0,0.36)]">
          <Image
            src="/assets/limoncello-arancello-limone-gramado.png"
            alt="Garrafas de Arancello e Limoncello LIMONE GRAMADO com laranjas e limões frescos"
            width={1024}
            height={1536}
            sizes="(max-width: 768px) 92vw, 450px"
            className="h-auto w-full rounded-xl bg-[#0f1628] object-contain"
          />
          <figcaption className="px-2 pb-1 pt-3 text-center text-xs font-semibold uppercase tracking-[0.1em] text-[var(--muted)]">
            Arancello e Limoncello LIMONE GRAMADO · 500 ml · 30% vol
          </figcaption>
        </figure>

        <div>
          <p className="eyebrow">Nossos produtos</p>
          <h2 className="mb-4 font-[var(--font-heading)] text-4xl font-semibold md:text-6xl">
            Quatro sabores, uma assinatura
          </h2>
          <p className="text-[var(--muted)]">
            Nossos licores são produzidos artesanalmente em pequenos lotes, com frutas selecionadas e um processo
            cuidadoso que preserva o aroma fresco e o equilíbrio natural de cada fruta.
          </p>
          <p className="mt-4 text-[var(--muted)]">
            Inspirados na tradição italiana e feitos com atenção aos detalhes, os quatro sabores da Limone Gramado
            oferecem experiências elegantes e refrescantes, perfeitas para momentos de celebração.
          </p>
          <ul className="mt-5 space-y-3 text-[var(--muted)]">
            <li className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-[#e3d188]" />Frutas selecionadas</li>
            <li className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-[#e3d188]" />Pequenos lotes artesanais</li>
          </ul>
          <div className="mt-7 flex items-center gap-4 border-y border-[var(--line)] py-4">
            <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[rgba(236,215,165,0.38)] bg-black">
              <Image
                src="/assets/limone-logo-monogram.png"
                alt=""
                fill
                sizes="56px"
                className="object-cover"
              />
            </span>
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#f0ddb1]">
              Assinatura artesanal de Gramado para momentos especiais
            </p>
          </div>
          <p className="mt-5 text-sm text-[var(--muted)]">
            <strong className="text-[var(--ink)]">Onde comprar:</strong> {salesLocationNames}, em Gramado/RS.
          </p>
          <a className="mt-3 inline-block text-sm font-semibold text-[var(--gold)] underline underline-offset-4" href="#onde-encontrar">
            Ver endereços e mapas
          </a>
        </div>
      </div>
      <div className="container-limone mt-8">
        <ul aria-label="Sabores da Limone Gramado" className="grid gap-4 sm:grid-cols-2">
          {flavors.map(({ name, profile, abv, image, alt, description }) => (
            <li key={name} className="surface-card overflow-hidden p-5 md:p-6">
              <figure className="relative mx-auto aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-xl bg-[#0f1628]">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(max-width: 380px) 80vw, 320px"
                  className="object-contain"
                />
              </figure>
              <h3 className="mt-5 font-[var(--font-heading)] text-2xl font-semibold">{name}</h3>
              <p className="mt-1 text-sm font-semibold text-[var(--gold)]">{profile} · {abv}</p>
              <p className="mt-2 text-sm text-[var(--muted)]">{bottleSize}</p>
              <p className="mt-3 text-[var(--muted)]">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

