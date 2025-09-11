type Props = { title: string; description?: string };

export default function PlaceholderPage({ title, description }: Props) {
  return (
    <section className="container py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
          {title}
        </h1>
        <p className="mt-4 text-muted-foreground">
          {description ??
            "This section is coming soon. Continue prompting to fill in this page with full features."}
        </p>
      </div>
    </section>
  );
}
