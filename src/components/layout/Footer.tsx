import { Container } from "@/components/ui/container";
import Link from "next/link";
import { Facebook, Twitter, Youtube, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-8 border-t border-white/10">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold tracking-tighter text-primary">CAR<span className="text-white">WORLD</span></h3>
            <p className="text-gray-400 leading-relaxed">
              مركز عالم المركبات الجديدة، خيارك الأمثل لصيانة السيارات الأوروبية بأيدي خبراء محترفين وتقنيات حديثة.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Youtube className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">روابط سريعة</h4>
            <ul className="space-y-3">
              <li><Link href="#" className="text-gray-400 hover:text-primary transition-colors">الرئيسية</Link></li>
              <li><Link href="#about" className="text-gray-400 hover:text-primary transition-colors">من نحن</Link></li>
              <li><Link href="#services" className="text-gray-400 hover:text-primary transition-colors">خدماتنا</Link></li>
              <li><Link href="#contact" className="text-gray-400 hover:text-primary transition-colors">اتصل بنا</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">خدماتنا</h4>
            <ul className="space-y-3">
              <li><Link href="#" className="text-gray-400 hover:text-primary transition-colors">صيانة دورية</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-primary transition-colors">فحص كمبيوتر</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-primary transition-colors">صيانة كهرباء</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-primary transition-colors">تغيير زيوت</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">تواصل معنا</h4>
            <ul className="space-y-3 text-gray-400">
              <li>الرياض، حي القيروان</li>
              <li dir="ltr">+966 55 353 0009</li>
              <li>info@carworld-sa.com</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} مركز عالم المركبات الجديدة. جميع الحقوق محفوظة.</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
