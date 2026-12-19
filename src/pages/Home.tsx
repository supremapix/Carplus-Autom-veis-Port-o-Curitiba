import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { guideRoute } from '../data/local-areas';
import { BlogPreview } from '../components/blog/BlogPreview';
import { Hero } from '../components/home/Hero';
import { HomeIntroSection } from '../components/home/HomeIntroSection';
import { QuickSearchSection } from '../components/home/QuickSearchSection';
import { FeaturedVehicles } from '../components/home/FeaturedVehicles';
import { BrandShowcase } from '../components/home/BrandShowcase';
import { WhyCarplus } from '../components/home/WhyCarplus';
import { SellPromo } from '../components/home/SellPromo';
import { FinancingTradePromo } from '../components/home/FinancingTradePromo';
import { LocationSection } from '../components/home/LocationSection';
import { InstagramFeed } from '../components/home/InstagramFeed';
import { HomeFAQ } from '../components/home/HomeFAQ';
import { getHomeInventory } from '../services/vehicles';
import { Vehicle } from '../types/vehicle';
import { buildGlobalDealerJsonLd } from '../lib/seo';
import { SeoHead } from '../components/ui/SeoHead';

export function Home() {
  const [featuredVehicles, setFeaturedVehicles] = useState<Vehicle[]>([]);
  const [totalVehiclesCount, setTotalVehiclesCount] = useState<number>(0);

  useEffect(() => {
    getHomeInventory().then(({ vehicles, totalCount }) => {
      setFeaturedVehicles(vehicles);
      setTotalVehiclesCount(totalCount);
    });
  }, []);

  const jsonLd = buildGlobalDealerJsonLd();

  return (
    <div className="bg-white">
      {/* Head Meta Tags + JSON-LD */}
      <SeoHead
        title="Compra e Venda de Veículos em Curitiba | Carplus Autos"
        description="Compre, venda, troque ou consigne seu veículo em Curitiba na Carplus Autos, no Portão. Consulte fotos, preços e informações dos veículos disponíveis."
        canonicalUrl="https://www.carplusautos.com.br/"
        jsonLd={jsonLd}
      />

      {/* 1. Hero com Marquee de Marcas Transparente Integrado no Rodapé */}
      <Hero />

      {/* 2. Seção de Introdução SEO/GEO com Único H1 da Homepage */}
      <HomeIntroSection />

      {/* 3. Estoque Selecionado / Veículos em Destaque (Fundo Branco) */}
      <FeaturedVehicles vehicles={featuredVehicles} totalCount={totalVehiclesCount} />

      {/* 4. Faixa de Busca Rápida */}
      <QuickSearchSection />

      {/* 5. Grade de Marcas com Logos Oficiais (Acordeon Multimarcas) */}
      <BrandShowcase />

      {/* 6. Por Que Negociar na Carplus Autos (Bloco Preto 4 Pilares) */}
      <WhyCarplus />

      {/* 7. Quer Vender ou Trocar seu Carro (Fundo Branco com Foto da Loja) */}
      <SellPromo />

      {/* 8. Financiamento e Consignação (Dois Cards Grandes) */}
      <FinancingTradePromo />

      <BlogPreview />

      {/* 9. Onde Estamos (Localização & Mapa) */}
      <LocationSection />

      {/* 10. FAQ Tira-Dúvidas */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-7" aria-labelledby="guias-de-compra-e-venda">
        <h2 id="guias-de-compra-e-venda" className="font-display text-2xl font-bold sm:text-3xl">Guias para comprar, vender e chegar à loja</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            [guideRoute('comprar-seminovo'), 'Comprar um seminovo'],
            [guideRoute('vender-ou-trocar-carro'), 'Vender ou trocar meu carro'],
            ['/carros-curitiba-bairros', 'Bairros de Curitiba'],
            [guideRoute('vilas-e-nomes-populares'), 'Vilas e nomes populares'],
            ['/carros-regiao-metropolitana-curitiba', 'Cidades da Grande Curitiba'],
            [guideRoute('onibus-para-carplus-no-portao'), 'Chegar de ônibus ao Portão'],
          ].map(([url, label]) => <Link key={url} to={url} className="flex min-h-12 items-center rounded-xl border border-neutral-200 px-4 py-3 font-semibold underline hover:border-[#f59c00] focus-visible:outline-2">{label}</Link>)}
        </div>
      </section>

      <HomeFAQ />

      <InstagramFeed />
    </div>
  );
}
