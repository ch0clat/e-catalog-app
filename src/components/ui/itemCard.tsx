import { getAllItems } from "@/lib/actions";

// const productImages = [
//   {
//     imageSrc:
//       "https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-04-image-card-01.jpg",
//     imageAlt:
//       "Tall slender porcelain bottle with natural clay textured body and cork stopper.",
//   },
//   {
//     imageSrc:
//       "https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-04-image-card-02.jpg",
//     imageAlt:
//       "Olive drab green insulated bottle with flared screw lid and flat top.",
//   },
//   {
//     imageSrc:
//       "https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-04-image-card-03.jpg",
//     imageAlt:
//       "Person using a pen to cross a task off a productivity paper card.",
//   },
//   {
//     imageSrc:
//       "https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-04-image-card-04.jpg",
//     imageAlt:
//       "Hand holding black machined steel mechanical pencil with brass tip and top.",
//   },
//   {
//     imageSrc:
//       "https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-04-image-card-05.jpg",
//     imageAlt: "Paper card sitting upright in walnut card holder on desk.",
//   },
//   {
//     imageSrc:
//       "https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-04-image-card-06.jpg",
//     imageAlt:
//       "Stack of 3 small drab green cardboard paper card refill boxes with white text.",
//   },
//   {
//     imageSrc:
//       "https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-04-image-card-07.jpg",
//     imageAlt:
//       "Brass scissors with geometric design, black steel finger holes, and included upright brass stand.",
//   },
//   {
//     imageSrc:
//       "https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-04-image-card-08.jpg",
//     imageAlt:
//       "Textured gray felt pouch for paper cards with snap button flap and elastic pen holder loop.",
//   },
// ];

export default async function ItemCard() {
  const products = await getAllItems();

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
        <h2 className="sr-only">Products</h2>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-6">
          {products.map((product) => {
            return (
              <a key={product.id} href="#" className="group">
                <img
                  alt={product.name}
                  src={product.imgUrl}
                  className="aspect-square w-full rounded-lg bg-gray-200 object-cover group-hover:transform group-hover:scale-105 transition-all duration-200"
                />
                <h3 className="mt-4 text-sm text-gray-700">{product.name}</h3>
                <p className="text-xs text-gray-500">CATEGORY NAME</p>
                <p className="mt-1 text-lg font-medium text-gray-900">
                  ${product.price}
                </p>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
