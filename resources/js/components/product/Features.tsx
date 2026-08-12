import { Card, CardContent } from "@/components/ui/card";
import { RotateCcw, Shield, Truck } from "lucide-react";

interface FeaturesProps {
  shippingInfo?: string;
  warrantyInfo?: string;
  returnPolicy?: string;
}

export default function Features({ shippingInfo, warrantyInfo, returnPolicy }: FeaturesProps) {
  const features = [
    { icon: Truck, title: "Shipping", desc: shippingInfo || "Nationwide delivery across Nigeria" },
    { icon: Shield, title: "Authenticity", desc: warrantyInfo || "100% Genuine Publications Guarantee" },
    { icon: RotateCcw, title: "Returns", desc: returnPolicy || "14-day return & exchange policy" },
  ];
  return (
    <Card className="mb-16">
      <CardContent className="p-8">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="font-semibold text-foreground mb-1">
                  {feature.title}
                </h2>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
