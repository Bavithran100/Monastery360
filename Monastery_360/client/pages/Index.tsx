import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { monasteries, archives, events } from "@/data/mock";
import ImageWithFallback from "@/components/common/ImageWithFallback";
import HeroLiveBackground from "@/components/visual/HeroLiveBackground";

export default function Index() {
  const [query, setQuery] = useState("");
  const [rsvps, setRsvps] = useState<string[]>([]);
  const [offline, setOffline] = useState<boolean>(() => {
    try {
      const v = localStorage.getItem("m360-offline");
      return v === "1";
    } catch {
      return false;
    }
  });

  const filteredArchives = useMemo(() => {
    if (!query) return archives;
    const q = query.toLowerCase();
    return archives.filter(
      (a) => a.title.toLowerCase().includes(q) || a.type.toLowerCase().includes(q),
    );
  }, [query]);

  const toggleRsvp = (id: string) => {
    setRsvps((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleOffline = () => {
    const next = !offline;
    setOffline(next);
    try {
      localStorage.setItem("m360-offline", next ? "1" : "0");
    } catch {}
  };

  return (
    <>
      {/* Hero with live background */}
      <section className="relative overflow-hidden">
        <HeroLiveBackground />
        <div className="container py-16 md:py-24">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="text-sm uppercase tracking-widest text-amber-700">Sikkim · Heritage · Culture</p>
              <h1 className="mt-3 text-4xl md:text-6xl font-semibold leading-tight">
                Monastery<span className="text-amber-600">360</span>
              </h1>
              <p className="mt-4 text-lg text-muted-foreground max-w-xl">
                A digital heritage platform for Sikkim’s monasteries. Explore 360° virtual tours, archives, cultural calendars, and an interactive map—all in one place.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="lg" className="bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-600 hover:to-rose-700">
                  <a href="/tours">Explore Virtual Tours</a>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <a href="/directory">Browse Directory</a>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="grid grid-cols-3 gap-3">
                {monasteries.slice(0, 6).map((m, i) => (
                  <div key={m.id} className={`h-28 sm:h-32 md:h-36 rounded-lg overflow-hidden ${i % 2 === 0 ? "col-span-2" : "col-span-1"}`}>
                    <ImageWithFallback src={m.image} alt={m.name} className="h-full w-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/5" />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Map */}
      <section className="container py-12 md:py-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Interactive Map</h2>
            <p className="mt-2 text-muted-foreground max-w-2xl">Explore geo-tagged monastery locations. View routes and nearby attractions.</p>
          </div>
          <Button asChild variant="outline" className="hidden sm:inline-flex">
            <a href="/map">Open Map</a>
          </Button>
        </div>
        <div className="overflow-hidden rounded-md border">
          <iframe
            title="Sikkim Map"
            className="h-[360px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54256.37322638874!2d88.5623!3d27.3389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1712832000000"
            allowFullScreen
          />
        </div>
      </section>

      {/* Directory preview */}
      <section className="container py-12 md:py-16" id="directory">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Monasteries Directory</h2>
            <p className="mt-2 text-muted-foreground max-w-2xl">Browse the heritage sites of Sikkim. Click through to learn their history and view galleries.</p>
          </div>
          <Button asChild variant="outline" className="hidden sm:inline-flex">
            <a href="/directory">View All</a>
          </Button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {monasteries.slice(0, 3).map((m) => (
            <Card key={m.id} className="overflow-hidden">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <ImageWithFallback src={m.image} alt={m.name} className="h-full w-full object-cover transition-transform duration-300 hover:scale-105" />
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{m.name}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground">{m.district}</p>
                <p className="mt-2 text-sm leading-relaxed line-clamp-3">{m.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Virtual Tour embed moved below Directory */}
      <section className="container py-12 md:py-16" id="tours">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Virtual Tours</h2>
            <p className="mt-2 text-muted-foreground max-w-2xl">Walk through monastery interiors and surroundings in 360°. Narrated walkthroughs with multi-language support.</p>
          </div>
          <Button asChild variant="outline" className="hidden sm:inline-flex">
            <a href="/tours">Open Tours</a>
          </Button>
        </div>
        <Card>
          <CardContent className="pt-6">
            <div className="grid gap-4 md:grid-cols-[1fr,260px]">
              <div className="aspect-video w-full overflow-hidden rounded-md">
                <iframe title="360° Panorama" className="h-full w-full" src="https://cdn.pannellum.org/2.5/pannellum.htm#panorama=https://pannellum.org/images/bma-1.jpg&autoLoad=true&haov=360&vaov=180" allowFullScreen />
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Narration Language</label>
                  <select className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm">
                    <option>English</option>
                    <option>हिन्दी (Hindi)</option>
                    <option>བོད་ཡིག (Tibetan)</option>
                    <option>नेपाली (Nepali)</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Walkthrough</label>
                  <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="inline-block size-2 rounded-full bg-emerald-500" /> Guided narration available (demo)
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Offline Demo Mode</label>
                  <div className="mt-2 flex items-center justify-between rounded-md border px-3 py-2">
                    <span className="text-sm text-muted-foreground max-w-[14ch]">Cache JSON for offline browsing</span>
                    <button onClick={toggleOffline} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${offline ? "bg-amber-600" : "bg-muted"}`} aria-pressed={offline}>
                      <span className={`inline-block size-5 transform rounded-full bg-white shadow transition-transform ${offline ? "translate-x-5" : "translate-x-1"}`} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Archives search */}
      <section className="container py-12 md:py-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Digital Archives</h2>
            <p className="mt-2 text-muted-foreground max-w-2xl">Search scanned manuscripts, murals, and documents. MongoDB Atlas will power storage and search.</p>
          </div>
          <Button asChild variant="outline" className="hidden sm:inline-flex">
            <a href="/archives">Open Archives</a>
          </Button>
        </div>
        <Card>
          <CardContent className="pt-6">
            <div className="grid gap-4 md:grid-cols-[1fr,300px]">
              <div>
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search archives (e.g. thangka, manuscript)" className="w-full rounded-md border bg-background px-3 py-2 text-sm" />
                <p className="mt-2 text-sm text-muted-foreground">Showing {filteredArchives.length} of {archives.length} items</p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {filteredArchives.slice(0, 6).map((a) => (
                  <div key={a.id} className="aspect-square overflow-hidden rounded-md border">
                    <ImageWithFallback src={a.thumbnail} alt={a.title} className="h-full w-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Cultural Calendar */}
      <section className="container py-12 md:py-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Cultural Calendar</h2>
            <p className="mt-2 text-muted-foreground max-w-2xl">Festivals, rituals, and ceremonies. RSVP to bookmark events.</p>
          </div>
          <Button asChild variant="outline" className="hidden sm:inline-flex">
            <a href="/calendar">Open Calendar</a>
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {events.slice(0, 3).map((ev) => (
            <Card key={ev.id}>
              <CardHeader>
                <CardTitle className="text-lg leading-snug">{ev.title}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground">{new Date(ev.date).toLocaleDateString()} · {ev.location}</p>
                <p className="mt-2 text-sm leading-relaxed line-clamp-3">{ev.description}</p>
                <div className="mt-4">
                  <Button size="sm" onClick={() => toggleRsvp(ev.id)} className={rsvps.includes(ev.id) ? "bg-emerald-600 hover:bg-emerald-700" : undefined}>
                    {rsvps.includes(ev.id) ? "Bookmarked" : "RSVP / Bookmark"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Tourist Utilities */}
      <section className="container py-12 md:py-16">
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Tourist Utilities</h2>
          <p className="mt-2 text-muted-foreground max-w-2xl">Plan your visit with transport tips, a smart audio guide concept, and offline-friendly demo.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Local Transport</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-sm text-muted-foreground">Shared cabs from Gangtok to major monasteries every hour. Demo routes only.</CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Smart Audio Guide</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-sm text-muted-foreground">Mock UI for GPS/Bluetooth beacons. Auto-plays narration on proximity (concept demo).</CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Offline Mode</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-sm text-muted-foreground">Toggle above to cache JSON and browse essentials without network. Ideal for remote areas.</CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
