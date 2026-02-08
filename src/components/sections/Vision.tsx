import { Container } from "@/components/ui/container";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Eye } from "lucide-react";

const Vision = () => {
  return (
    <section className="py-16 bg-background">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="bg-gradient-to-br from-card to-card/50 border-border/50">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary mb-4">
                <Eye className="w-6 h-6" />
              </div>
              <CardTitle className="text-2xl">رؤيتنا</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                أن نكون المركز الأول والمفضل لصيانة السيارات الأوروبية في المملكة، من خلال تقديم خدمات مبتكرة وحلول تقنية متقدمة تفوق توقعات العملاء.
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-card to-card/50 border-border/50">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary mb-4">
                <Target className="w-6 h-6" />
              </div>
              <CardTitle className="text-2xl">هدفنا</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                توفير خدمات صيانة شاملة وموثوقة، وبناء علاقات طويلة الأمد مع عملائنا مبنية على الثقة والشفافية والجودة العالية في العمل.
              </p>
            </CardContent>
          </Card>
        </div>
      </Container>
    </section>
  );
};

export default Vision;
