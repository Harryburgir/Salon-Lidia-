import { ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { Reveal, RevealGroup } from "@/components/scroll-reveal";
import { ServiceCategoryAccordion } from "@/components/service-category-accordion";
import { booksyUrl } from "@/lib/salon-services";
import { readServiceCatalog, type SalonLocationSlug } from "@/lib/service-catalog";
import { readServiceGallery } from "@/lib/service-gallery";
import { getServiceKey } from "@/lib/service-key";

export async function Services({
  locationSlug = "bydgoszcz",
  location = "Bydgoszcz",
}: {
  locationSlug?: SalonLocationSlug;
  location?: string;
}) {
  const categories = (await readServiceCatalog())[locationSlug];
  const gallery = await readServiceGallery();
  const serviceCount = categories.reduce(
    (total, category) => total + category.services.length,
    0,
  );

  return (
    <section id="uslugi" className="scroll-mt-24 bg-secondary px-6 py-24 sm:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-12 grid gap-8 md:grid-cols-[1fr_0.65fr] md:items-end">
          <div>
            <p className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-primary">
              <Sparkles size={14} aria-hidden="true" />
              Oferta salonu · {location}
            </p>
            <h2 className="font-serif text-4xl font-light leading-tight text-foreground sm:text-5xl lg:text-6xl">
              Znajdź chwilę<br className="hidden sm:block" /> dla siebie
            </h2>
          </div>
          <div>
            <p className="max-w-md text-base leading-7 text-muted-foreground">
              Od stylizacji paznokci i rzęs po masaże oraz pielęgnację twarzy. Przejrzyj ofertę i wybierz usługę dla siebie.
            </p>
            <Link
              href={booksyUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-foreground transition-colors hover:text-primary"
            >
              Rezerwuj wizytę na Booksy <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mb-8 flex flex-wrap gap-2" aria-label="Kategorie usług">
          {categories.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="rounded-full border border-border px-4 py-2 text-xs text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {category.title}
            </a>
          ))}
        </div>

        <RevealGroup className="border-t border-border">
          {categories.map((category, index) => (
            <ServiceCategoryAccordion
              key={category.id}
              id={category.id}
              title={category.title}
              intro={category.intro}
              index={index}
              defaultOpen={index < 2}
              services={category.services.map((service) => ({
                name: service.name,
                price: service.price,
                duration: service.duration,
                note: service.note,
                images: gallery[getServiceKey(category.id, service.name)] ?? [],
              }))}
            />
          ))}
        </RevealGroup>

        <Reveal className="mt-8 flex flex-col items-start justify-between gap-5 border-t border-border pt-7 sm:flex-row sm:items-center">
          <p className="max-w-2xl text-xs leading-6 text-muted-foreground">
            Zestawienie obejmuje {serviceCount} pozycji widocznych w ofercie Booksy. Cennik i dostępność mogą się zmieniać; przy pakietach endermologii Booksy pokazuje różne kwoty — aktualne warunki potwierdź przed rezerwacją.
          </p>
          <Link
            href={booksyUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 text-xs uppercase tracking-[0.16em] text-foreground transition-colors hover:text-primary"
          >
            Sprawdź dostępne terminy <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
