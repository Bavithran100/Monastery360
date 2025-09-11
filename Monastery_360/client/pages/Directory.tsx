import { monasteries } from "@/data/mock";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ImageWithFallback from "@/components/common/ImageWithFallback";

export default function DirectoryPage() {
  return (
    <section className="container py-12" id="directory">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Monasteries Directory
          </h1>
          <p className="mt-2 text-muted-foreground max-w-2xl">
            Discover sacred sites across Sikkim. Browse a curated list of
            monasteries with brief descriptions and locations.
          </p>
        </div>
        <div className="hidden sm:block">
          <Button variant="secondary" asChild>
            <a href="/map">View Map</a>
          </Button>
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {monasteries.map((m) => (
          <Card key={m.id} className="overflow-hidden">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <ImageWithFallback
                src={m.image}
                alt={m.name}
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
            <CardHeader>
              <CardTitle className="text-xl">{m.name}</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm text-muted-foreground">{m.district}</p>
              <p className="mt-2 text-sm leading-relaxed line-clamp-3">
                {m.description}
              </p>
              <div className="mt-4 flex gap-2">
                <Button asChild size="sm">
                  <Link to={`/tours`}>360° Tour</Link>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <Link to={`/map`}>View on Map</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
