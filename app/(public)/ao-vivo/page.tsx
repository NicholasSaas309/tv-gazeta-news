import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/public/page-header";
import { SectionHeading } from "@/components/public/section";
import { LivePlayer } from "@/components/player/live-player";
import { LiveViewers } from "@/components/player/live-viewers";
import { StateNewsTabs } from "@/components/news/state-news-tabs";
import { getSiteSettings } from "@/lib/settings";
import { getAllStateFeeds } from "@/lib/news";

export const metadata = { title: "Ao Vivo" };

// Dinâmica: reflete a troca da transmissão e traz as notícias sempre atualizadas.
export const dynamic = "force-dynamic";

export default async function AoVivoPage() {
  const settings = await getSiteSettings();
  const feeds = await getAllStateFeeds(12);

  return (
    <>
      <PageHeader
        eyebrow="Transmissão"
        title="Ao Vivo"
        subtitle="Acompanhe a transmissão ao vivo da TV Gazeta News."
        right={<LiveViewers />}
      />

      <Container className="py-10">
        {/* AGORA — transmissão no ar */}
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-white animate-live-pulse" aria-hidden="true" />
            Agora
          </span>
          <span className="text-sm text-content-muted">O que está no ar</span>
        </div>

        <div className="mt-4">
          <LivePlayer source={settings.liveSource} />
        </div>

        <p className="mt-4 text-sm text-content-muted">
          O selo <strong className="text-content">AO VIVO</strong> e o contador de
          espectadores aparecem automaticamente quando a transmissão está no ar.
        </p>

        {/* Notícias (sempre atualizadas, como na home) */}
        <section className="mt-12 border-t border-line pt-8">
          <SectionHeading title="Últimas notícias" href="/noticias" linkLabel="Ver todas" />
          <p className="mt-2 text-sm text-content-muted">
            Manchetes locais atualizadas automaticamente.
          </p>
          <div className="mt-6">
            <StateNewsTabs feeds={feeds} limit={9} />
          </div>
        </section>
      </Container>
    </>
  );
}
