import { Container } from "@/components/ui/container";
import { CheckCircle2, ShieldCheck, Clock, HeartHandshake } from "lucide-react";

const reasons = [
  { icon: Clock, title: "خبرة لسنوات", description: "تراكم خبرات طويلة في مجال السيارات الألمانية." },
  { icon: ShieldCheck, title: "قطع غيار أصلية", description: "نضمن لك استخدام قطع غيار أصلية ومعتمدة." },
  { icon: HeartHandshake, title: "الثقة والشفافية", description: "تعامل صادق وشفاف في جميع مراحل الصيانة." },
  { icon: CheckCircle2, title: "دعم متواصل", description: "فريقنا جاهز لخدمتك والإجابة على استفساراتك." },
];

const WhyUs = () => {
  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 -skew-y-3 transform origin-top-right z-0" />
      <Container className="relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">لماذا تختارنا؟</h2>
          <div className="w-20 h-1.5 bg-primary rounded-full mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="flex flex-col items-center text-center space-y-4 p-6 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all">
              <div className="p-4 rounded-full bg-primary/10 text-primary">
                <reason.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold">{reason.title}</h3>
              <p className="text-muted-foreground text-sm">{reason.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default WhyUs;
