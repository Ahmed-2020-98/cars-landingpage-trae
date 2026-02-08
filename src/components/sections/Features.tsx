import { Container } from "@/components/ui/container";
import { Card, CardContent } from "@/components/ui/card";
import { Activity, Award, Clock } from "lucide-react";

const features = [
  {
    icon: Activity,
    title: "دقة التشخيص",
    description: "نستخدم أحدث أجهزة الكمبيوتر لفحص السيارات وتحديد الأعطال بدقة متناهية."
  },
  {
    icon: Award,
    title: "خبراء محترفون",
    description: "فريق من المهندسين والفنيين ذوي الخبرة الطويلة في صيانة السيارات الأوروبية."
  },
  {
    icon: Clock,
    title: "سرعة الإنجاز",
    description: "نقدر وقتك، لذا نلتزم بإنجاز أعمال الصيانة في أسرع وقت ممكن وبجودة عالية."
  }
];

const Features = () => {
  return (
    <section className="py-16 bg-background">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-border/50 bg-card/50 hover:bg-card transition-colors duration-300">
              <CardContent className="flex flex-col items-center text-center p-8 space-y-4">
                <div className="p-4 rounded-full bg-primary/10 text-primary mb-4">
                  <feature.icon className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Features;
