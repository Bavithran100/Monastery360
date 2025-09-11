export default function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-8 grid gap-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex size-8 items-center justify-center rounded-md bg-gradient-to-br from-amber-500 to-rose-600 text-white font-bold">
              M
            </span>
            <span className="font-semibold text-lg tracking-tight">
              Monastery360
            </span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-sm">
            A digital heritage platform preserving the cultural and spiritual
            legacy of Sikkim's monasteries.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold mb-3">Explore</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <a href="/tours" className="hover:text-foreground">
                Virtual Tours
              </a>
            </li>
            <li>
              <a href="/map" className="hover:text-foreground">
                Interactive Map
              </a>
            </li>
            <li>
              <a href="/directory" className="hover:text-foreground">
                Monasteries Directory
              </a>
            </li>
            <li>
              <a href="/archives" className="hover:text-foreground">
                Digital Archives
              </a>
            </li>
            <li>
              <a href="/calendar" className="hover:text-foreground">
                Cultural Calendar
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold mb-3">About</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Built for a fast, visually appealing, hackathon-ready demo.</li>
            <li>
              Data shown is sample/dummy content. MongoDB Atlas integration
              coming next.
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Monastery360. All rights reserved.
      </div>
    </footer>
  );
}
