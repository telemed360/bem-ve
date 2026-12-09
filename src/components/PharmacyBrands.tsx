import { MapPin, Store } from "lucide-react";
import Reveal from "./Reveal";
import { localPharmacies, pbmNetwork, pharmacyChains } from "@/lib/site";

/** Rede credenciada: selo da PBM, carrossel com as redes de farmácias e farmácias por cidade. */
export function PharmacyBrands() {
  return (
    <section id="rede-credenciada" className="relative overflow-hidden pb-20 pt-6 sm:pt-10">
      <div className="container-jmx">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">
              <Store className="h-3.5 w-3.5" aria-hidden />
              Rede PBM · {pbmNetwork}
            </span>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight sm:text-3xl">
              Compre seus medicamentos nas principais redes de farmácias
            </h2>
            <p className="mt-3 text-[0.9375rem] text-ink-muted">
              O crédito do seu plano é usado na rede credenciada {pbmNetwork}, com mais de 25 mil farmácias em todo o Brasil.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="relative mt-10 border-y border-slate-200/80 bg-white/70 py-6">
        <div className="overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-6 pr-6 [animation-duration:45s] hover:[animation-play-state:paused]">
            {[0, 1].map((dup) => (
              <ul key={dup} className="flex shrink-0 items-center gap-6" aria-hidden={dup === 1}>
                {pharmacyChains.map((name) => (
                  <li
                    key={name}
                    className="flex h-16 min-w-[11rem] items-center justify-center rounded-2xl border border-slate-200 bg-white px-7 shadow-soft"
                  >
                    <span className="whitespace-nowrap font-display text-xl font-extrabold uppercase tracking-wide text-brand-800/75">
                      {name}
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>

      {localPharmacies.length > 0 && (
        <div className="container-jmx mt-14">
          {localPharmacies.map(({ city, stores }) => (
            <Reveal key={city}>
              <div className="mx-auto max-w-4xl">
                <div className="flex flex-col items-center gap-3 text-center">
                  <p className="text-sm font-semibold text-ink-muted">Farmácias credenciadas perto de você</p>
                  <span className="rounded-full bg-brand-600 px-6 py-2 font-display text-lg font-extrabold text-white shadow-soft">
                    {city}
                  </span>
                </div>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {stores.map((s) => (
                    <li key={s.name + s.address} className="overflow-hidden rounded-3xl border-2 border-brand-500/60 bg-white shadow-soft">
                      <p className="bg-brand-900 px-5 py-3 font-display text-lg font-extrabold text-white">{s.name}</p>
                      <div className="flex items-center gap-4 px-5 py-4">
                        <MapPin className="h-7 w-7 shrink-0 text-accent-500" aria-hidden />
                        <span className="h-10 w-px bg-brand-900/40" aria-hidden />
                        <p className="leading-snug">
                          <span className="block font-bold text-ink">{s.address}</span>
                          <span className="text-sm text-ink-soft">{s.district}</span>
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
          <p className="mt-6 text-center text-xs text-ink-muted">
            Consulte a rede atualizada e as condições do benefício.
          </p>
        </div>
      )}
    </section>
  );
}

export default PharmacyBrands;
