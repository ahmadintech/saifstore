import { CheckCircle2 } from "lucide-react";
import { usePage } from "@inertiajs/react";

function parseJsonSetting<T>(value: any, fallback: T): T {
  if (!value) return fallback;
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(fallback) && !Array.isArray(parsed) ? fallback : parsed;
  } catch {
    return fallback;
  }
}

export default function AboutPage() {
  const { globalSettings = {} } = usePage<any>().props;

  const heroTitle = globalSettings.about_hero_title || "Our Story";
  const heroSubtitle = globalSettings.about_hero_subtitle || "Nurturing minds through books, knowledge, and quality stationery.";
  const paragraph1 = globalSettings.about_who_we_are_1 || "Founded with a passion for reading and learning in Maiduguri, Alhakeem Book Store has grown into a leading destination for book lovers, students, and educators. We believe that books have the power to shape minds and change lives.";
  const paragraph2 = globalSettings.about_who_we_are_2 || "Our curated collection spans Islamic literature, fiction, non-fiction, children's books, and everyday stationery essentials. Every item we sell is carefully selected for quality and value.";
  const values = parseJsonSetting(globalSettings.about_values_json, [
    { title: "Authenticity", description: "We guarantee 100% authenticity on every single product we sell. No fakes, ever." },
    { title: "Quality First", description: "We handpick our inventory to ensure only premium, top-tier quality reaches our customers." },
    { title: "Community", description: "We are more than a store. We are a community of passionate readers and learners." },
  ] as { title: string; description: string }[]);

  return (
    <div className="bg-background pb-16">
      {/* Hero Section */}
      <div className="relative w-full h-[300px] sm:h-[400px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1600&auto=format&fit=crop"
          alt="About Alhakeem Book Store"
          width={1600}
          height={600}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{heroTitle}</h1>
          <p className="text-gray-200 text-lg max-w-2xl">{heroSubtitle}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-16 max-w-5xl">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-foreground">Who We Are</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              {paragraph1}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {paragraph2}
            </p>
          </div>
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=800&auto=format&fit=crop"
              alt="Our Store"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="bg-gray-50 rounded-3xl p-8 sm:p-12">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Our Core Values</h2>
          <div className="grid sm:grid-cols-3 gap-8">
            {values.map((value, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-xl mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
