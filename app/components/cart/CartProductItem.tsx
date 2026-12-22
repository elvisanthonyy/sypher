"use client";
import { CartItem } from "@/app/context/CartContext";
import { useRouter } from "next/navigation";
import Image from "next/image";
import ButtonIcon from "../admin/ButtonIcon";

interface ChildProps {
  cartItem: CartItem;

  removeFromCart: () => void;
}

const CartProductItem = ({ cartItem, removeFromCart }: ChildProps) => {
  const router = useRouter();
  const total =
    cartItem?.price && cartItem?.qty ? cartItem?.price * cartItem?.qty : 0;
  return (
    <div className="flex rounded-[26px] mx-auto p-3 gap-4 shrink-0 bg-white justify-start h-40 border border-border text-black items-center flex w-full bg-red-500">
      <section className="h-full border-border rounded-[8px] bg-[#fafafa] flex  items-center gap-4">
        <div className="h-full aspect-square shrink-0 rounded-[14px] overflow-hidden border-b border-b-sypher-light-darkBorder bg-sypher-light-border ">
          {cartItem?.image?.url && (
            <Image
              height={100}
              width={200}
              alt="cart product image"
              src={cartItem.image.url}
              className="w-full h-full object-cover"
            />
          )}
        </div>
      </section>

      <section className="w-full h-full justify-end flex-col flex gap-[14px]">
        <div className="flex flex-col">
          <div className="text-[18px] tracking-tight text-secondary-700 font-semibold">{`N${total.toLocaleString()}`}</div>
          <div className="text-[#b4b4b4] text-[14px]">{cartItem?.name}</div>
        </div>
        <div className="flex gap-2 border-t pt-[14px] border-[#d8d8d8]">
          <button
            onClick={() =>
              router.push(
                `/product/reservation/${cartItem.productId ? cartItem.productId : cartItem._id}`,
              )
            }
            className="w-full cursor-pointer flex items-center justify-center gap-2 active:opacity-70 h-[34px] text-[14px] pr-1  text-white bg-primary-400 rounded-[14px]"
          >
            <ButtonIcon size={16} icon="/icons/edit-icon.svg" />
            <p className="lg:hidden">Reserve</p>
          </button>
          <button
            onClick={removeFromCart}
            className="w-full flex items-center justify-center gap-2 cursor-pointer bg-text active:opacity-70 h-[34px] pr-1 text-[14px] text-white rounded-[14px]"
          >
            <ButtonIcon size={16} icon="/icons/trash-icon.svg" />
            <p className="lg:hidden">Delete</p>
          </button>
        </div>
      </section>
    </div>
  );
};

export default CartProductItem;
