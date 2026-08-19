import Navbar from "@/components/ui/navbar";
import ItemCard from "@/components/ui/itemCard";

export default function ItemPage() {
  return (
    <div className="bg-white flex flex-col min-h-screen">
      <Navbar />
      <main className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20 px-6 lg:px-12 mt-10">
        <div className="space-y-3">
          <img
            src="https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-04-image-card-01.jpg"
            alt="Hand holding black machined steel mechanical pencil with brass tip and top."
            className="w-auto h-auto rounded-lg object-cover border-2 aspect-square"
          />
        </div>
        <div className="py-20 px-6 lg:px-12">
          <h1 className="text-3xl font-bold text-gray-900">ITEM NAME</h1>
          <p className="text-sm text-gray-600 mt-2">ITEM DESCRIPTION</p>

        </div>

      </main>
        <ItemCard />
    </div>
  );
}
