import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import PlantCard from "@/components/PlantCard";
import SectionTitle from "@/components/SectionTitle";

export default function Home() {
  return (
    <main className="bg-black">

      <Navbar />

      <Hero />

      {/* Trending Plants Section */}
      <section className="px-6 lg:px-12 py-24">

        <div className="max-w-7xl mx-auto">

          <SectionTitle title="Our Trendy plants" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

            <PlantCard
              title="For Small Decs Ai Plat"
              price="$599"
              image="/images/plant.png"
            />

            <PlantCard
              title="Ficus Plant"
              price="$799"
              image="/images/plant.png"
            />

            <PlantCard
              title="Indoor Green Plant"
              price="$399"
              image="/images/plant.png"
            />

          </div>

        </div>

      </section>

      <Footer />

    </main>
  );
}