import { Container } from "@/components/ui/container";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  { name: "محمد العتيبي", rating: 5, text: "تجربة ممتازة وخدمة راقية. الشباب محترفين والسيارة رجعت وكالة." },
  { name: "سعد القحطاني", rating: 5, text: "أفضل مركز صيانة تعاملت معه في الرياض. دقة في المواعيد وأسعار مناسبة." },
  { name: "خالد الدوسري", rating: 5, text: "فريق عمل محترم جداً وخدمة سريعة. أنصح الجميع بالتعامل معهم." },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-background">
      <Container>
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">ماذا يقول عملاؤنا</h2>
          <div className="w-20 h-1.5 bg-primary rounded-full mx-auto" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <Card key={index} className="bg-card border-border/50">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center font-bold text-lg">
                  {t.name[0]}
                </div>
                <div>
                  <h3 className="font-bold">{t.name}</h3>
                  <div className="flex gap-0.5 text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < t.rating ? "fill-current" : ""}`} />
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{t.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Testimonials;
