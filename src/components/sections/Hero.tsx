"use client";

import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import NextImage from "next/image";

const Hero = () => {
  return (
    <section className="relative h-[85vh] min-h-[600px] w-full overflow-hidden bg-black">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <NextImage
          src="https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2070&auto=format&fit=crop"
          alt="Luxury Car Workshop"
          fill
          className="object-cover opacity-60"
          priority
        />
      </div>
      
      {/* Overlay Gradient */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />

      <Container className="relative z-20 flex h-full items-center">
        <div className="max-w-2xl space-y-6 pt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-extrabold leading-tight tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            مركز عالم المركبات الجديدة <span className="text-primary">لصيانة السيارات الألمانية</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-gray-300 md:text-xl"
          >
            مركز متخصص في صيانة السيارات الألمانية باستخدام أحدث التقنيات وفريق فني محترف. نقدم خدمات متكاملة تضمن أداءً مثالياً لسيارتك.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <Button size="lg" className="gap-2 text-lg font-bold">
              <Phone className="h-5 w-5" />
              اتصل بنا الآن
            </Button>
            <Button size="lg" variant="outline" className="gap-2 text-lg font-bold border-white text-white hover:bg-white hover:text-black">
              <MessageCircle className="h-5 w-5" />
              تواصل عبر واتساب
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
