import Link from "next/link";
import * as motion from "framer-motion/client";
import { ICategory } from "@/types";

interface HomeCategoriesSectionProps {
  categories: ICategory[];
}

export function HomeCategoriesSection({
  categories,
}: HomeCategoriesSectionProps) {
  return (
    <section className="container mx-auto pt-20 px-6 pb-20">
      <div className="grid grid-cols-2 gap-6 md:grid-cols-4 lg:grid-cols-6">
        {categories.slice(0, 6).map((cat, index) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <Link
              href={`/meals?category=${cat.name}`}
              className="group relative flex h-40 flex-col items-center justify-center gap-4 overflow-hidden rounded-3xl bg-card border border-border transition-all hover:border-primary/40 hover:shadow-2xl"
            >
              <div className="rounded-2xl bg-muted p-4 transition-transform group-hover:scale-110 group-hover:rotate-6 text-primary">
                <span className="text-[16px] font-bold">
                  {cat.name.charAt(0)}
                </span>
              </div>
              <span className="font-serif text-lg font-bold text-foreground">
                {cat.name}
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
