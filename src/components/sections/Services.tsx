import { Container } from "@/components/ui/container";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wrench, Zap, Cog, Snowflake, Droplet, Search } from "lucide-react";

const services = [
  { icon: Wrench, title: "صيانة محركات السيارات", description: "إصلاح وتوضيب المحركات بأحدث المعدات." },
  { icon: Zap, title: "صيانة كهرباء السيارات", description: "فحص وإصلاح الأنظمة الكهربائية والحساسات." },
  { icon: Cog, title: "صيانة ميكانيكا السيارات", description: "صيانة أنظمة التعليق والفرامل ونقل الحركة." },
  { icon: Snowflake, title: "صيانة تكييف السيارات", description: "شحن فريون، إصلاح كمبروسر، وتنظيف دورة التكييف." },
  { icon: Droplet, title: "تغيير الزيت والفلتر", description: "استخدام زيوت أصلية معتمدة من المصنعين." },
  { icon: Search, title: "فحص شامل للسيارات", description: "فحص كمبيوتر شامل قبل الشراء أو للصيانة الدورية." },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-muted/20">
      <Container>
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">خدماتنا المتميزة</h2>
          <div className="w-20 h-1.5 bg-primary rounded-full mx-auto" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            نقدم مجموعة شاملة من خدمات صيانة السيارات لضمان راحة بالك وسلامتك على الطريق.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="group hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
              <CardHeader>
                <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-7 h-7" />
                </div>
                <CardTitle className="pt-4">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Services;
