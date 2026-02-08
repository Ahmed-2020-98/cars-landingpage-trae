"use client";

import { Container } from "@/components/ui/container";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  { q: "هل يتم استخدام قطع غيار أصلية؟", a: "نعم، نحن نلتزم باستخدام قطع الغيار الأصلية المعتمدة من الشركات المصنعة لضمان الجودة والأداء." },
  { q: "هل يمكن حجز موعد مسبق؟", a: "بالتأكيد، يمكنك حجز موعد عبر الهاتف أو الواتساب أو من خلال الموقع لتجنب الانتظار." },
  { q: "كم تستغرق الصيانة؟", a: "تختلف المدة حسب نوع الصيانة، ولكننا نحرص دائماً على إنجاز العمل في أسرع وقت ممكن مع الحفاظ على الجودة." },
  { q: "هل يوجد فحص إلكتروني؟", a: "نعم، نستخدم أحدث أجهزة الفحص الإلكتروني لتشخيص الأعطال بدقة عالية." },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-muted/20">
      <Container className="max-w-4xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">الأسئلة الشائعة</h2>
          <div className="w-20 h-1.5 bg-primary rounded-full mx-auto" />
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-border rounded-lg bg-card overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex items-center justify-between w-full p-4 text-right font-bold transition-colors hover:bg-muted/50"
              >
                <span>{faq.q}</span>
                <ChevronDown className={cn("w-5 h-5 transition-transform duration-200", openIndex === index && "rotate-180")} />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="p-4 pt-0 text-muted-foreground border-t border-border/50">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default FAQ;
