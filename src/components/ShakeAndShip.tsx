import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ShakeAndShip() {
  return <section aria-labelledby="shake-ship-title" className="relative z-10 mx-auto max-w-4xl px-5 py-10 sm:px-6">
    <div className="ink-card p-6 sm:p-8">
      <p className="eyebrow text-terracotta">RECAP · PHILADELPHIA · NOV 20, 2026</p>
      <h2 id="shake-ship-title" className="mt-3 display-tight text-4xl text-forest sm:text-5xl">Shake &amp; Ship</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">A music x running x tech day on Philadelphia Marathon weekend. We ran a shakeout at noon on Friday, Nov 20, 2026, then built all afternoon at 2212 Spruce Street. It was free and no coding was required.</p>
      <p className="mt-3 leading-relaxed text-ink">Winner: <a href="https://noslop-marketing.lovable.app" target="_blank" rel="noopener" className="font-semibold text-terracotta underline underline-offset-4">NoSlop</a> by Jordan Reinecke.</p>
      <Button asChild className="brush-btn mt-5 min-h-12 rounded-none bg-terracotta px-6 display-tight text-lg text-terracotta-ink hover:bg-forest hover:text-forest-ink"><a href="https://grytphilly.com" target="_blank" rel="noopener">See the event page <ArrowUpRight /></a></Button>
    </div>
  </section>;
}