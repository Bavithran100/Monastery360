import { useMemo, useState } from "react";
import { monasteries } from "@/data/mock";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ImageWithFallback from "@/components/common/ImageWithFallback";

export default function Tours() {
  const [selected, setSelected] = useState(monasteries[0]);
  const [lang, setLang] = useState("English");

  const panoSrc = useMemo(() => {
    // Demo panorama (replace with real monastery panoramas later)
    return "https://cdn.pannellum.org/2.5/pannellum.htm#panorama=https://pannellum.org/images/bma-1.jpg&autoLoad=true&haov=360&vaov=180";
  }, [selected]);

  return (
    <section className="container py-12 md:py-16">
      <div className="mb-6">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Virtual Tours</h1>
        <p className="mt-2 text-muted-foreground max-w-2xl">
          Choose a monastery to begin a 360° walkthrough. Narration language: {lang} (demo).
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr,320px]">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">{selected.name}</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="aspect-video w-full overflow-hidden rounded-md">
              <iframe title={`${selected.name} 360 Tour`} className="h-full w-full" src={panoSrc} allowFullScreen />
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span>{selected.district}</span>
              <span>•</span>
              <span className="line-clamp-1">{selected.description}</span>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium">Narration Language</label>
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm"
            >
              <option>English</option>
              <option>हिन्दी (Hindi)</option>
              <option>བོད་ཡིག (Tibetan)</option>
              <option>नेपाली (Nepali)</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">Available Tours</label>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {monasteries.map((m) => (
                <button
                  key={m.id}
                  className={`text-left rounded-md border p-2 transition-colors hover:border-foreground ${selected.id === m.id ? "border-foreground" : "border-border"}`}
                  onClick={() => setSelected(m)}
                >
                  <div className="aspect-video w-full overflow-hidden rounded">
                    <ImageWithFallback src={m.image} alt={m.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="mt-2 text-sm font-medium leading-tight">{m.name}</div>
                  <div className="text-xs text-muted-foreground">{m.district}</div>
                </button>
              ))}
            </div>
          </div>

          <Button asChild>
            <a href="/map">View on Map</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
