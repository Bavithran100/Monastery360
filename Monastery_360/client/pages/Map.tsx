import { monasteries } from "@/data/mock";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function MapPage() {
  const center = { lat: 27.3389, lng: 88.5623 };

  const directionUrl = (lat: number, lng: number) =>
    `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

  const searchUrl = (lat: number, lng: number) =>
    `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  return (
    <section className="container py-12 md:py-16">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Interactive Map</h1>
          <p className="mt-2 text-muted-foreground max-w-2xl">
            Browse geo-tagged monastery locations across Sikkim. Click a site for directions or details.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr,360px]">
        <Card>
          <CardContent className="pt-6">
            <div className="overflow-hidden rounded-md border">
              <iframe
                title="Sikkim Map"
                className="h-[420px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54256.37322638874!2d${center.lng}!3d${center.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1712832000000`}
                allowFullScreen
              />
            </div>
          </CardContent>
        </Card>

        <div className="space-y-3">
          <h2 className="text-sm font-semibold tracking-wide uppercase text-muted-foreground">Monasteries</h2>
          {monasteries.map((m) => (
            <Card key={m.id}>
              <CardHeader>
                <CardTitle className="text-base">{m.name}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0 text-sm text-muted-foreground">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    {m.district}
                  </div>
                  <div className="flex gap-2">
                    <Button asChild size="sm">
                      <a href={directionUrl(m.lat, m.lng)} target="_blank" rel="noreferrer">Directions</a>
                    </Button>
                    <Button asChild variant="outline" size="sm">
                      <a href={searchUrl(m.lat, m.lng)} target="_blank" rel="noreferrer">Open Map</a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
