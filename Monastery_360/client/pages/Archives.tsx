import { useMemo, useState } from "react";
import { archives } from "@/data/mock";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ImageWithFallback from "@/components/common/ImageWithFallback";

export default function ArchivesPage() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<string>("all");

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return archives.filter((a) => {
      const matchesQ = !q || a.title.toLowerCase().includes(q);
      const matchesT = type === "all" || a.type === type;
      return matchesQ && matchesT;
    });
  }, [query, type]);

  return (
    <section className="container py-12 md:py-16">
      <div className="mb-6">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Digital Archives</h1>
        <p className="mt-2 text-muted-foreground max-w-2xl">
          Search scanned manuscripts, murals, documents and photos preserved digitally. Data is demo; Atlas integration next.
        </p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="grid gap-4 md:grid-cols-[1fr,260px]">
            <div>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search archives (e.g. thangka, manuscript)"
                className="w-full rounded-md border bg-background px-3 py-2 text-sm"
              />
              <p className="mt-2 text-sm text-muted-foreground">{filtered.length} results</p>
            </div>
            <div>
              <label className="text-sm font-medium">Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm"
              >
                <option value="all">All</option>
                <option value="manuscript">Manuscripts</option>
                <option value="mural">Murals</option>
                <option value="document">Documents</option>
                <option value="photo">Photos</option>
              </select>
            </div>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((a) => (
              <Card key={a.id} className="overflow-hidden">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <ImageWithFallback src={a.thumbnail} alt={a.title} className="h-full w-full object-cover" />
                </div>
                <CardHeader>
                  <CardTitle className="text-base leading-snug">{a.title}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
