import { Container } from "@/components/ui/container";
import NextImage from "next/image";

const stats = [
  { label: "سنوات خبرة", value: "+15" },
  { label: "صيانة منجزة", value: "+820" },
  { label: "رضا العملاء", value: "+358" },
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">من نحن</h2>
            <div className="w-20 h-1.5 bg-primary rounded-full" />
            <p className="text-lg text-muted-foreground leading-relaxed">
              مركز عالم المركبات الجديدة هو وجهتك الموثوقة لصيانة السيارات الأوروبية الفاخرة في الرياض. نحن نجمع بين الخبرة الطويلة والتقنيات الحديثة لضمان أفضل رعاية لسيارتك.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              نفخر بتقديم خدمات متميزة تلبي توقعات عملائنا، مع الالتزام بأعلى معايير الجودة والشفافية في التعامل. فريقنا مدرب على التعامل مع أعقد المشاكل التقنية في السيارات الألمانية.
            </p>
            
            <div className="grid grid-cols-3 gap-6 pt-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl">
            <NextImage 
              src="https://images.unsplash.com/photo-1504222490245-4367b8b74545?q=80&w=2070&auto=format&fit=crop"
              alt="مركز صيانة سيارات"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default About;
