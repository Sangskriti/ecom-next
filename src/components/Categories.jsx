import CategoryCard from "./CategoryCard";
import { topCategories } from "@/data/categories";

export default function Categories() {
  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-4">

        <div className="flex justify-between items-center mb-5 ">
          <div className="flex items-center gap-3">

            <h2 className="font-semibold text-xl">
              Top Categories
             
            </h2>

             <span className="text-sm text-gray-500">
              New products with updated stocks.
            </span>
        
          </div>

          <button className="text-sm text-gray-500 hover:text-black cursor-pointer">
            View All →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-10 gap-4">
          {topCategories.map((item) => (
            <CategoryCard
              key={item.id}
              item={item}
            />
          ))}
        </div>

      </div>
    </section>
  );
}