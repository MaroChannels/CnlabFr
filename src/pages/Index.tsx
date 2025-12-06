import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Shop from "@/components/Shop";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Shop />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
