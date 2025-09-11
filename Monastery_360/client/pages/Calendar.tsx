import { useState } from "react";
import { events } from "@/data/mock";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function CalendarPage() {
  const [rsvps, setRsvps] = useState<string[]>([]);

  const toggle = (id: string) =>
    setRsvps((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <section className="container py-12 md:py-16">
      <div className="mb-6">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Cultural Calendar</h1>
        <p className="mt-2 text-muted-foreground max-w-2xl">
          Festivals, rituals, and ceremonies across Sikkim. Bookmark events and plan your visit.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {events.map((ev) => (
          <Card key={ev.id}>
            <CardHeader>
              <CardTitle className="text-lg leading-snug">{ev.title}</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm text-muted-foreground">
                {new Date(ev.date).toLocaleDateString()} · {ev.location}
              </p>
              <p className="mt-2 text-sm leading-relaxed line-clamp-3">
                {ev.description}
              </p>
              <div className="mt-4">
                <Button
                  size="sm"
                  onClick={() => toggle(ev.id)}
                  className={rsvps.includes(ev.id) ? "bg-emerald-600 hover:bg-emerald-700" : undefined}
                >
                  {rsvps.includes(ev.id) ? "Bookmarked" : "RSVP / Bookmark"}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
