import React from 'react';
import { Link } from 'react-router-dom';
import { citySource, metroSource, localPages, regions, metro, guideRoute, type LocalPage } from '../data/local-areas';
import { buildBreadcrumbJsonLd, buildGlobalDealerJsonLd } from '../lib/seo';
import { buildWhatsAppLink } from '../lib/whatsapp';
import { SeoHead } from '../components/ui/SeoHead';

const site = 'https://www.carplusautos.com.br';
const address = 'Av. Presidente Arthur da Silva Bernardes, 1323, Portão, Curitiba – PR';
const metroExamples = [
  { city: 'Colombo', areas: 'Guaraituba, Maracanã e São Gabriel', source: 'https://prefeitura.colombo.pr.gov.br/dados-gerais-colombo/' },
  { city: 'Pinhais', areas: 'Centro, Pineville, Vargem Grande e Weissópolis', source: 'https://geo.pinhais.pr.gov.br/geo/download/GuiadeRuas.pdf#page=18' },
  { city: 'São José dos Pinhais', areas: 'Afonso Pena, Centro e São Pedro', source: 'https://www.sjp.pr.gov.br/mapas-do-municipio/' },
];
const directions = (origin: string) => 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(origin) + '&destination=' + encodeURIComponent(address);
const map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address);
export const localTitle = (page: LocalPage) => page.title + ' | Carplus Autos';
export function localJsonLd(page: LocalPage) {
  const global = buildGlobalDealerJsonLd();
  return [
    global,
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': site + page.route + '#webpage', url: site + page.route, name: page.title, description: page.description, inLanguage: 'pt-BR', about: { '@id': site + '/#autodealer' } },
    buildBreadcrumbJsonLd([{ name: 'Início', url: site + '/' }, { name: page.title, url: site + page.route }]),
  ];
}
export function LocalCars({ page }: { page: LocalPage }) {
  const isCity = page.route === localPages[1].route;
  const isMetro = page.route === localPages[2].route;
  const groups = page.group === 'popular' ? ['vila'] : page.group === 'onibus' ? ['linha'] : [];
  const hubSlugs = ['comprar-seminovo', 'vender-ou-trocar-carro', 'vilas-e-nomes-populares', 'onibus-para-carplus-no-portao'];
  const related: Record<string, string[]> = {
    'fazendinha-curitiba': ['vila-rigoni-fazendinha', 'linha-611-fazendinha-portao'],
    'novo-mundo-curitiba': ['vila-formosa-novo-mundo', 'linha-203-santa-candida-capao-raso'],
    'capao-raso-curitiba': ['linha-203-santa-candida-capao-raso'],
    'vila-rigoni-fazendinha': ['fazendinha-curitiba', 'linha-611-fazendinha-portao'],
    'vila-formosa-novo-mundo': ['novo-mundo-curitiba'],
    'araucaria-pr': ['linha-h12-araucaria-portao'],
    'linha-h12-araucaria-portao': ['araucaria-pr'],
    'linha-611-fazendinha-portao': ['fazendinha-curitiba'],
    'linha-203-santa-candida-capao-raso': ['capao-raso-curitiba'],
  };
  const specific = related[page.route.split('/').pop() || ''] || [];
  const guides = localPages.filter(item => item !== page && (
    item.route === localPages[0].route || item.route === localPages[1].route || item.route === localPages[2].route ||
    hubSlugs.some(slug => item.route === guideRoute(slug)) ||
    specific.some(slug => item.route === guideRoute(slug)) ||
    (item.group && groups.includes(item.group))
  ));
  const area = (name: string, group: 'bairro' | 'municipio') => {
    const guide = localPages.find(p => p.locality === name && p.group === group);
    return guide ? <Link className="font-semibold underline" to={guide.route}>{name}</Link> :
      group === 'municipio' && name === 'Curitiba' ? <Link className="font-semibold underline" to={localPages[1].route}>{name}</Link> : name;
  };
  const action = (intent: string) => buildWhatsAppLink('Olá! Vim pelo site da Carplus Autos. ' + intent + '\n\n' + site + page.route);
  const button = 'inline-flex min-h-12 items-center justify-center rounded-xl px-5 py-3 font-bold focus-visible:outline-2 focus-visible:outline-offset-4';
  return <div className="bg-white text-[#121212]">
    <SeoHead title={localTitle(page)} description={page.description} canonicalUrl={site + page.route} jsonLd={localJsonLd(page)} />
    <div className="mx-auto max-w-6xl px-4 sm:px-7 py-8 sm:py-12">
      <nav aria-label="Você está em" className="mb-6 text-sm"><Link to="/" className="underline">Início</Link><span aria-hidden="true"> / </span><span aria-current="page">{page.title}</span></nav>
      <section className="rounded-3xl border border-[#eadcc4] bg-[#fff8ec] p-6 sm:p-10">
        <p className="text-sm font-bold uppercase tracking-wider">Carplus Autos • Portão, Curitiba</p>
        <h1 className="mt-3 max-w-4xl font-display text-3xl font-bold sm:text-5xl">{page.title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">{page.answer}</p>
        <div className="mt-6 flex flex-wrap gap-3" aria-label="Comprar ou vender">
          <Link data-track-location="guia-local-estoque" to="/estoque" className={button + ' bg-[#121212] text-white'}>Ver carros disponíveis</Link>
          <a data-track-location="guia-local-avaliacao" href={action('Quero avaliar meu carro para venda ou troca. Marca/modelo: ___, ano: ___, km: ___.')} className={button + ' bg-[#f59c00] text-[#121212]'}>Pedir avaliação pelo WhatsApp</a>
        </div>
      </section>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {page.sections.map(([title, copy]) => <section key={title} className="rounded-2xl border border-neutral-200 p-5 sm:p-6">
          <h2 className="text-xl font-bold">{title}</h2>
          <p className="mt-2 leading-relaxed text-neutral-700">{copy}</p>
        </section>)}
        <section className="rounded-2xl border border-neutral-200 p-5 sm:p-6">
          <h2 className="text-xl font-bold">Endereço e contato da loja</h2>
          <address className="mt-2 not-italic">{address}. <a className="font-semibold underline" href="tel:+5541988740258">(41) 98874-0258</a>.</address>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
            <a className="py-2 font-semibold underline" href={map}>Traçar rota para o Portão</a>
            <a data-track-location="guia-local-compra" className="py-2 font-semibold underline" href={action('Quero comprar um seminovo. Podem confirmar a disponibilidade do carro que vi no estoque?')}>Falar sobre um carro do estoque</a>
            <Link className="py-2 font-semibold underline" to="/venda-seu-carro">Enviar avaliação pelo formulário</Link>
          </div>
        </section>
      </div>
      {isCity && <section className="mt-10" aria-labelledby="bairros-oficiais">
        <h2 id="bairros-oficiais" className="text-2xl font-bold">Bairros oficiais de Curitiba por regional</h2>
        <p className="my-3">Campo Comprido aparece em duas regionais na divisão municipal, mas é um único bairro.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {regions.map(([name, places]) => <section key={name} className="rounded-xl border border-neutral-200 p-4"><h3 className="font-bold">Regional {name}</h3><p className="mt-1">{places.split(', ').map((place, i) => <React.Fragment key={place}>{i ? ', ' : ''}{area(place, 'bairro')}</React.Fragment>)}.</p></section>)}
        </div>
        <p className="mt-3"><a className="underline" href={citySource}>Fonte: Prefeitura de Curitiba</a></p>
        <h3 className="mt-6 text-xl font-bold">CIC e nomes populares</h3>
        <p className="mt-2">CIC é a sigla de Cidade Industrial de Curitiba. A Vila Nossa Senhora da Luz é uma localidade dentro da CIC, não um bairro oficial à parte. <a className="underline" href="https://www.curitiba.pr.gov.br/noticias/vila-nossa-senhora-da-luz-ira-receber-a-rua-da-cidadania-da-cic/51578">Veja a referência da prefeitura</a>.</p>
      </section>}
      {isMetro && <section className="mt-10" aria-labelledby="municipios-rmc">
        <h2 id="municipios-rmc" className="text-2xl font-bold">Os 29 municípios da Região Metropolitana de Curitiba</h2>
        <p className="mt-2">A lista é uma referência para planejar sua ida à loja em Curitiba e não indica lojas, retirada ou entrega nessas cidades.</p>
        <ul className="my-4 grid grid-cols-2 gap-2 sm:grid-cols-3">{metro.split(', ').map(name => <li className="rounded-lg border border-neutral-200 px-3 py-2" key={name}>{area(name, 'municipio')}</li>)}</ul>
        <a className="underline" href={metroSource}>Fonte: Agência de Assuntos Metropolitanos do Paraná</a>
        <h3 className="mt-6 text-xl font-bold">Planeje a saída pelo seu bairro</h3>
        <p className="mt-2">Escolha um ponto de partida e ajuste a rota para o seu endereço no mapa.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">{metroExamples.map(({ city, areas, source }) => <section key={city} className="rounded-xl border border-neutral-200 p-4">
          <h4 className="font-bold">{city}</h4><p className="mt-2">{areas}.</p>
          <a className="mt-2 block py-1 underline" href={directions(city + ', PR')}>Traçar rota de {city}</a>
          <a className="block py-1 text-sm underline" href={source}>Fonte municipal</a>
        </section>)}</div>
      </section>}
      {page.sources && page.sources.length > 0 && <section className="mt-8" aria-labelledby="fontes-guia">
        <h2 id="fontes-guia" className="text-xl font-bold">Referências e consultas oficiais</h2>
        <ul className="mt-2 space-y-2">{page.sources.map(([label, url]) => <li key={url}><a className="inline-block py-1 underline" href={url}>{label}</a></li>)}</ul>
      </section>}
      {page.group === 'linha' && <p className="mt-6">
        <a className="font-semibold underline" href={directions('Terminal Portão, Curitiba - PR')}>Planejar o trecho do Terminal Portão até a Carplus Autos</a>
      </p>}
      <nav aria-label="Guias locais da Carplus Autos" className="mt-10 border-t border-neutral-200 pt-6">
        <h2 className="text-xl font-bold">Mais guias para negociar seu veículo</h2>
        <ul className="mt-3 space-y-3">{guides.map(item => <li key={item.route}><Link className="inline-block py-1 font-semibold underline" to={item.route}>{item.title}</Link></li>)}<li><Link className="inline-block py-1 font-semibold underline" to="/blog/checklist-comprar-carro-usado-curitiba">Checklist para comprar carro usado</Link></li></ul>
      </nav>
    </div>
  </div>;
}
