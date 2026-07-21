import { CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-background pb-16">
      {/* Hero Section */}
      <div className="relative w-full h-[300px] sm:h-[400px] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=1600&auto=format&fit=crop"
          alt="About Saif Store"
          width={1600}
          height={600}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Story</h1>
          <p className="text-gray-200 text-lg max-w-2xl">Redefining sneaker culture with premium collections and unparalleled service.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-16 max-w-5xl">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-foreground">Who We Are</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Founded with a passion for footwear, Saif Store has grown into a leading destination for sneaker enthusiasts and lifestyle fashion lovers. We believe that what you wear on your feet is a fundamental expression of your identity.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our curated collection spans from timeless classics to the most exclusive modern releases. Every pair we sell is 100% authentic, carefully inspected by our team of experts.
            </p>
          </div>
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=800&auto=format&fit=crop"
              alt="Our Store"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="bg-gray-50 rounded-3xl p-8 sm:p-12">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Our Core Values</h2>
          <div className="grid sm:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-xl mb-3">Authenticity</h3>
              <p className="text-muted-foreground text-sm">We guarantee 100% authenticity on every single product we sell. No fakes, ever.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-xl mb-3">Quality First</h3>
              <p className="text-muted-foreground text-sm">We handpick our inventory to ensure only premium, top-tier quality reaches our customers.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-xl mb-3">Community</h3>
              <p className="text-muted-foreground text-sm">We are more than a store. We are a community of passionate sneaker enthusiasts.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
