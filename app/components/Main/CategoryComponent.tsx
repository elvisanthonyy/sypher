"use client";
import ProductComponent from "./ProductComponent";
import { IProduct } from "@/models/product";
import { MainRange } from "./Main";

interface ChildProps {
  category: string;
  mainRange: MainRange;
  products: IProduct[];
  categories: string[];
  productNotInCategories?: IProduct[];
}

const CategoryComponent = ({
  category,
  mainRange,
  products,
  categories,
  productNotInCategories,
}: ChildProps) => {
  console.log(productNotInCategories);

  //filter for just products in category
  const categoryProducts =
    category === "others"
      ? productNotInCategories
      : products?.filter((e) => e?.name?.toLowerCase()?.includes(category));

  //fiter for products in category and within filter price range
  const productsWithPriceFilter = categoryProducts?.filter(
    (e) => e?.price >= mainRange.start && e?.price <= mainRange.end,
  );

  //capitalize first letter
  const splitName = category.split("");
  const firstLetter = splitName[0].toUpperCase();
  splitName.shift();
  const mainName = [...firstLetter, ...splitName];

  return (
    <section
      className={` ${productsWithPriceFilter?.length > 0 ? "flex" : "hidden"} flex  flex-col pt-3  gap-3 w-full`}
    >
      <div className="font-semibold px-4 md:px-[128px] tracking-[-2%] text-[16px] text-text">
        {`${mainName.join("")} Products`}
      </div>
      <div className="flex px-4 md:px-[128px] shrink-0 custom-scrollbar border-b border-border overflow-x-scroll md:pb-4 gap-3 justify-start items-center w-auto min-w-full ">
        {productsWithPriceFilter?.map((product: IProduct) => (
          <ProductComponent
            key={product._id.toString()}
            mainRange={mainRange}
            product={product}
          />
        ))}
      </div>
    </section>
  );
};

export default CategoryComponent;
