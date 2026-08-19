"use client";

import Image from "next/image";
import Navbar from "@/components/ui/navbar";
import ItemCard from "@/components/ui/itemCard";
import coverImage from "../../public/pt_asahimas_chemical_cover.jpg";
import footer from "@/public/footer.png";
import "./globals.css";

export default function Home() {
  return (
    <div className="bg-white flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 px-6 lg:px-12 mt-10">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-1 gap-12 items-center text-center">
            {/* Text Content - Left */}
            <div className="space-y-3">
              <div className="bg-[var(--color-primary-green)] skew-x-12 inline-block px-4 py-2 rounded-lg">
                <h1
                  id="main-hero-text"
                  className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight"
                >
                  ASC IT Catalog
                </h1>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                Information Technology Group of PT Asahimas Chemical
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Explore our curated collection of high-quality products from
                trusted brands. Find exactly what you're looking for with our
                easy-to-use catalog.
              </p>
              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => {
                    const catalogSection = document.getElementById("catalog");
                    if (catalogSection) {
                      catalogSection.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="bg-[var(--color-primary-blue)] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[var(--color-primary-green)] hover:transition-colors"
                >
                  Explore Catalog
                </button>
              </div>
            </div>

            {/* Image - Right
            <div className="relative h-80 lg:h-96 bg-gray-100 rounded-lg overflow-hidden">
              <Image
                src={coverImage}
                alt="Hero Product"
                fill
                className="object-cover"
              />
            </div> */}
          </div>
        </section>
        {/* Hero Section End */}

        {/* Catalog */}
        <section id="catalog" className="flex-col gap-6 mt-12">
          {/* Filter */}
          <div className="flex justify-between items-center rounded-lg px-6 lg:px-12 py-4 border-b border-gray-200 shadow">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Filter Settings
              </h2>
            </div>
          </div>
          {/* Product Grid */}
          <ItemCard />
        </section>
      </main>
      
      <footer/>
    </div>
  );
}
