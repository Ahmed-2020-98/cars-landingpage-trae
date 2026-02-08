import { Container } from "@/components/ui/container";

const brands = [
  "Mercedes-Benz", "BMW", "Audi", "Porsche", 
  "Bentley", "Rolls Royce", "Jaguar", "Land Rover"
];

const Brands = () => {
  return (
    <section id="brands" className="py-16 bg-muted/50">
      <Container>
         <div className="text-center mb-10">
          <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl">الماركات التي نخدمها</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {brands.map((brand, index) => (
            <div key={index} className="flex items-center justify-center h-24 bg-card rounded-lg border border-border/50 shadow-sm grayscale hover:grayscale-0 transition-all duration-300 hover:border-primary/50 cursor-pointer">
              <span className="text-lg font-bold text-foreground/80">{brand}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Brands;
