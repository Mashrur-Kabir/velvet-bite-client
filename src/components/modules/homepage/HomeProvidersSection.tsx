import { IProvider } from "@/types";
import { ChefHat } from "lucide-react";
import Link from "next/link";

interface HomeProvidersSectionProps {
  providers: IProvider[];
}

export function HomeProvidersSection({ providers }: HomeProvidersSectionProps) {
  return (
    <section className="container mx-auto px-6 py-20 bg-muted/30 rounded-[4rem]">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-serif font-bold text-foreground">
          Master Kitchens
        </h2>
        <p className="text-muted-foreground mt-2">
          The artisans behind your favorite flavors.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {providers.map((provider) => (
          <Link
            key={provider.id}
            href={`/providers/${provider.id}`}
            className="p-8 bg-card rounded-[2.5rem] border border-border hover:border-primary/40 transition-all text-center group"
          >
            <div className="size-16 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
              <ChefHat size={32} />
            </div>
            <h3 className="font-bold text-xl text-foreground">
              {provider.name}
            </h3>
            <p className="text-xs text-muted-foreground mt-1 uppercase tracking-widest truncate">
              {provider.address}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
