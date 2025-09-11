import { NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/tours", label: "Virtual Tours" },
  { to: "/map", label: "Map" },
  { to: "/directory", label: "Directory" },
  { to: "/archives", label: "Archives" },
  { to: "/calendar", label: "Calendar" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <a
          href="https://7debb49943d5498cb6fa0c86b428bbe5-ebb814bf987a4100b34deffd0.fly.dev/"
          className="flex items-center gap-2"
        >
          <div
            className="inline-flex size-8 items-center justify-center rounded-[6px] text-white font-bold border border-[#fcfaf8]"
            style={{
              backgroundImage:
                "url(https://cdn.builder.io/api/v1/image/assets%2F28fc3ed69ed8444d8954ec2989cd219c%2Ff444cee27a4d44b99830295b69489be6)",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
              backgroundSize: "cover",
            }}
          >
            M
          </div>
          <span className="font-semibold text-lg tracking-tight underline">
            Monastery<span className="text-amber-600">360</span>
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `text-sm transition-colors hover:text-foreground ${isActive ? "text-foreground" : "text-muted-foreground"}`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="secondary" className="hidden sm:inline-flex">
            <a href="#directory">Explore Now</a>
          </Button>
          <Button
            asChild
            className="bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-600 hover:to-rose-700"
          >
            <a href="#tours">Start Tour</a>
          </Button>
        </div>
      </div>
    </header>
  );
}
