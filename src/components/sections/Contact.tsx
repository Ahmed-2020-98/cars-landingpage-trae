import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="mb-8 space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">تواصل معنا</h2>
              <div className="w-20 h-1.5 bg-primary rounded-full" />
              <p className="text-muted-foreground">
                نسعد بخدمتكم والإجابة على استفساراتكم. تواصلوا معنا عبر القنوات التالية أو قوموا بزيارتنا في المركز.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">اتصل بنا</h3>
                  <p className="text-muted-foreground" dir="ltr">+966 55 353 0009</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">البريد الإلكتروني</h3>
                  <p className="text-muted-foreground">info@carworld-sa.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">الموقع</h3>
                  <p className="text-muted-foreground">القيروان، الرياض، المملكة العربية السعودية</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">ساعات العمل</h3>
                  <p className="text-muted-foreground">السبت - الخميس: 08:00 ص - 09:00 م</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-card p-8 rounded-2xl border border-border shadow-lg">
            <h3 className="text-2xl font-bold mb-6">أرسل لنا رسالة</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">الاسم</label>
                  <input id="name" type="text" className="w-full p-3 rounded-md bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="الاسم الكريم" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">البريد الإلكتروني</label>
                  <input id="email" type="email" className="w-full p-3 rounded-md bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="example@email.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium">الموضوع</label>
                <input id="subject" type="text" className="w-full p-3 rounded-md bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="موضوع الرسالة" />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">الرسالة</label>
                <textarea id="message" rows={4} className="w-full p-3 rounded-md bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="كيف يمكننا مساعدتك؟" />
              </div>
              <Button type="submit" className="w-full font-bold text-lg h-12">إرسال الرسالة</Button>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Contact;
