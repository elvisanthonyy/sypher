import { IProduct } from "@/models/product";
import Image from "next/image";
import api from "@/libs/api";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaEdit, FaTrash } from "react-icons/fa";
import ButtonIcon from "../admin/ButtonIcon";
import DeleteModal from "../Modal";

interface ChildProps {
  product: IProduct;
  stateProducts: IProduct[];
  selectedFilter: string;

  setStateProducts: React.Dispatch<React.SetStateAction<IProduct[]>>;
}

const AdminProduct = ({
  product,
  setStateProducts,
  stateProducts,
  selectedFilter,
}: ChildProps) => {
  const router = useRouter();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const deleteProduct = () => {
    api
      .post("/api/product/delete", { productId: product._id })
      .then((res) => {
        if (res.data.message === "product deleted") {
          setIsDeleteModalOpen(false);
          const filteredProducts = stateProducts.filter(
            (sProduct) => sProduct._id?.toString() !== product._id.toString(),
          );
          console.log(filteredProducts.length);
          setStateProducts(filteredProducts);
        }
      })
      .catch((err) => {
        console.error("error", err);
      });
  };
  return (
    <div
      className={` w-full p-3 ${selectedFilter === "all" || selectedFilter === product.category.toLowerCase() ? "flex" : "hidden"} gap-[14px] rounded-[26px] text-black border h-40 border-border justify-center bg-white`}
    >
      <DeleteModal
        api={deleteProduct}
        isDeleteModalOpen={isDeleteModalOpen}
        setIsDeleteModalOpen={setIsDeleteModalOpen}
      />
      <section className="flex gap-3 rounded-[14px] aspect-square bg-gray-100 items-center h-full aspect-square">
        {product?.image?.url && (
          <div className="h-full rounded-[14px] aspect-square overflow-hidden">
            <Image
              height={300}
              width={500}
              alt="product image"
              src={product?.image?.url}
              className="h-full object-cover"
            />
          </div>
        )}
      </section>

      <section className="flex flex-col gap-2 text-[14px] min-w-0 h-full w-full justify-end">
        <div className="flex text-[14px] text-text flex-col">
          <div className="text-[16px] text-secondary-700 font-semibold">
            {product?.price && `₦${product?.price}.00`}
          </div>
          <div className="font-semibold truncate w-full">{product?.name}</div>

          <div className="">{product?.category}</div>
        </div>
        <div className="flex px-0 pt-[14px] border-t border-[#d8d8d8]">
          <button
            onClick={() => router.push(`/product/edit/${product._id}`)}
            className="w-full active:opacity-70 mr-4 gap-2 h-[34px] rounded-[14px] flex justify-center items-center pr-1 bg-text text-white"
          >
            <ButtonIcon size={16} icon="/icons/edit-icon.svg" />
            <p className=" lg:hidden"> Edit </p>
          </button>
          <button
            onClick={() => setIsDeleteModalOpen(true)}
            className="w-full h-[34px] rounded-[14px] flex justify-center items-center active:opacity-70 pr-1 bg-primary-400 gap-2  text-white"
          >
            <ButtonIcon size={16} icon="/icons/admin-product-delete-icon.svg" />
            <p className=" lg:hidden">Delete </p>
          </button>
        </div>
      </section>
    </div>
  );
};

export default AdminProduct;
