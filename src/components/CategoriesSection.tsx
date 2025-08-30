import CategoryItem from "./CategoryItem";

const CategoriesSection = () => {
  return (
    <div className="max-w-screen-2xl px-5 mx-auto mt-24">
      <h2 className="text-black text-5xl font-normal tracking-[1.56px] max-sm:text-4xl mb-12">
        Kategorilerimiz
      </h2>
      <div className="flex justify-between flex-wrap gap-y-10">
        <CategoryItem
          categoryTitle="Özel Baskı"
          image="product1.webp"
          link="special-edition"
        />
        <CategoryItem
          categoryTitle="Lüks Koleksiyon"
          image="product2.webp"
          link="luxury-collection"
        />
        <CategoryItem
          categoryTitle="Yaz Sürümü"
          image="product3.webp"
          link="summer-edition"
        />
        <CategoryItem
          categoryTitle="Benzersiz Koleksiyon"
          image="product4.webp"
          link="unique-collection"
        />
      </div>
    </div>
  );
};
export default CategoriesSection;
