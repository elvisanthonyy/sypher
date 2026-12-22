"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import { toast } from "react-toastify";
import api from "@/libs/api";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaCamera } from "react-icons/fa";
import Loading from "../loading/Loading";
import { IProduct } from "@/models/product";
import Image from "next/image";
import CompletedComponent from "../CompletedComponent";
import SpecComponent from "../SpecComponent";
import Icon from "../Icon";

export interface FormFields {
  name: string;
  type: string;
  category: string;
  description: string;
  unitsAvailable: Number;
  price: number;
  image: FileList;
}

interface ChildProps {
  product: IProduct;
}

const EditProductMain = ({ product }: ChildProps) => {
  const [pageNumber, setPageNumber] = useState(1);
  const pages = [1, 2];
  //for adding new specifications
  const [specificationInput, setSpecificationInput] = useState("");
  const [specifications, setSpecifications] = useState(
    product?.specifications || [],
  );
  //to check if any specs input is empty
  const [isAnySpecEmpty, setIsAnySpecEmpty] = useState(false);
  const [isUploading, setIsUploading] = useState(false); // State to track if the upload is in progress

  //limit specifications to one or all
  const [seeAll, setSeeAll] = useState(2);
  const router = useRouter();
  const { register, handleSubmit, reset, watch } = useForm<FormFields>({
    defaultValues: {
      name: product?.name,
      type: product?.type,
      category: product?.category,
      description: product?.description,
      unitsAvailable: product?.unitsAvailable,
      price: product?.price,
    },
  });
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [completedState, setCompletedState] = useState("");
  //Variable to save deleted spec to undo
  const [deleted, setDeleted] = useState({
    index: 0,
    spec: "",
  });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files?.[0];
    if (files) {
      setPreview(URL.createObjectURL(files));
      console.log(preview);
      setFile(files);
    }
  };

  const onSubmit = async (data: FormFields) => {
    setLoading(true);
    const formData = new FormData();
    let empty = false;
    formData.append("name", data.name);
    formData.append("type", data.type);
    formData.append("category", data.category);
    formData.append("description", data.description);
    formData.append("unitsAvailable", data.unitsAvailable.toString());
    formData.append("price", data.price.toString());
    formData.append("specification", JSON.stringify(specifications));

    if (file) {
      formData.append("image", file);
    }

    specifications.forEach((spec) => {
      if (spec.trim().length === 0) {
        empty = true;
        setIsAnySpecEmpty(empty);
      }
    });

    if (empty) {
      setLoading(false);
    } else {
      api
        .post(`/api/product/edit/${product?._id}`, formData)
        .then((res) => {
          setLoading(false);
          reset();
          setPageNumber(1);
          setLoading(false);
          setSpecifications([]);
          if (res.data.status === "okay") {
            setCompletedState("okay");
          } else {
            setCompletedState("error");
          }
        })
        .catch((error) => {
          setLoading(false);
          console.error("error", error);
        });
    }
  };

  //watch the form fields
  const name = watch("name");
  const type = watch("type");
  const category = watch("category");

  useEffect(() => {
    setPreview(product?.image?.url);
  }, []);

  //move to next page if all required fields are filled
  const nextPage = (data: FormFields) => {
    if (!data.name || !data.type || !data.category) {
      return;
    }
    setPageNumber(2);
  };

  const handleInputChange = (index, value) => {
    setSpecifications((prev) => {
      const updated = [...prev];
      updated[index] = value;
      return updated;
    });
  };
  return (
    <div>
      {completedState ? (
        <CompletedComponent
          status={status}
          title={
            status === "error" ? "something went wrong" : "Product updated!"
          }
          subTitle={
            status === "error"
              ? "Product couldn't be updated, please try again"
              : "Product has been updated successfully"
          }
          buttonTitle={status === "error" ? "retry" : "All products"}
          buttonLink={`/product/allproducts`}
          errorButtonAction={() => router.back()}
        />
      ) : (
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full px-5 lg:px-[128px] lg:items-start lg:justify-start flex flex-col lg:flex-row gap-6"
        >
          <div className="relative lg:h-full lg:w-[60%] mx-auto lg:mx-0 flex w-full">
            <div className="w-full lg:aspect-none lg:h-full aspect-[8/6] border-dashed border border-[#B2B2B2] rounded-lg overflow-hidden shrink-0 flex ">
              {preview && (
                <img
                  src={preview}
                  alt="prev img"
                  className="w-full h-full object-center object-cover"
                />
              )}
            </div>

            <label
              htmlFor="file"
              className="border-2 cursor-pointer text-white flex justify-center items-center border-white bg-black/50  absolute left-[50%] top-[50%] -translate-[50%]  text-center w-12 mx-auto h-12 rounded-full"
            >
              <FaCamera className="text-2lg" />
              <input
                {...register("image")}
                onChange={handleChange}
                placeholder="hello"
                type="file"
                id="file"
                className="hidden"
              />
            </label>
          </div>

          <div className="w-full h-full lg:justify-center lg:my-auto flex flex-col lg:w-[30%]">
            {/* indicator */}
            <section className="flex gap-1 mb-4">
              {pages.map((page, index) => (
                <div
                  key={index}
                  className={`h-1 w-full mb-2 rounded-full ${pageNumber >= index + 1 ? "bg-primary-400" : "bg-[#f2f2f2]"}`}
                />
              ))}
            </section>

            <section
              className={`w-full h-full justify-end ${pageNumber === 1 ? "flex" : "hidden"} flex-col gap-3`}
            >
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="name"
                  className="text-text text-[16px] flex flex-col"
                >
                  Product Name
                </label>
                <input
                  {...register("name", {
                    required: "name is required",
                  })}
                  type="text"
                  placeholder="Enter product name"
                  className="border outline-none text-[14px] border-border px-3 w-full h-[50px] rounded-[16px]"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="name"
                  className="text-text text-[16px] flex flex-col"
                >
                  Product Type
                </label>
                <input
                  {...register("type", {
                    required: "type is required",
                  })}
                  placeholder="Enter product type"
                  type="text"
                  className="border outline-none text-[14px] border-border px-3 w-full h-[50px] rounded-[16px]"
                />
              </div>
              <div className="flex-col flex gap-1">
                <label
                  htmlFor="category"
                  className="text-text text-[16px] flex flex-col"
                >
                  Product Category
                </label>
                <input
                  {...register("category", {
                    required: "category is required",
                  })}
                  placeholder="Enter product category"
                  type="text"
                  className="border outline-none text-[14px] border-border px-3 w-full h-[50px] rounded-[16px]"
                />
              </div>
              <div className="flex-col flex gap-1">
                <label
                  htmlFor="category"
                  className="text-text text-[16px] flex flex-col"
                >
                  Product Description
                </label>
                <textarea
                  {...register("description", {
                    required: "description is required",
                  })}
                  placeholder="Enter product description"
                  className="border outline-none text-[14px] border-border px-3 py-3 w-full h-[100px] rounded-[16px]"
                />
              </div>
              <button
                type="button"
                onClick={() => nextPage({ name, type, category } as FormFields)}
                className="w-full text-[14px] flex justify-center gap-2 mt-3 items-center active:opacity-70 bg-text h-[46px] bg-black text-white rounded-[32px]"
              >
                Next
                <div className="w-[20px] rotate-180 aspect-square">
                  <Image
                    src="/icons/upload-back-icon.svg"
                    alt="back icon"
                    height={50}
                    width={50}
                    draggable={false}
                    className="w-full h-full"
                  />
                </div>
              </button>
            </section>

            <section
              className={`w-full h-full justify-end ${pageNumber === 2 ? "flex" : "hidden"} flex-col gap-3`}
            >
              <div className="flex-col flex gap-1">
                <label
                  htmlFor="price"
                  className="text-text text-[16px] flex flex-col"
                >
                  Product Price
                </label>
                <input
                  {...register("price", {
                    required: "price is required",
                  })}
                  placeholder="Enter product price"
                  type="number"
                  className="border outline-none text-[14px] border-border px-3 w-full h-[50px] rounded-[16px]"
                />
              </div>
              <div className="flex-col flex gap-1">
                <label
                  htmlFor="unitsAvailable"
                  className="text-text text-[16px] flex flex-col"
                >
                  Units Available
                </label>
                <input
                  {...register("unitsAvailable", {
                    required: "unitsAvailable is required",
                  })}
                  type="number"
                  placeholder="Enter units available"
                  className="border outline-none text-[14px] border-border px-3 w-full h-[50px] rounded-[16px]"
                />
              </div>
              <div>
                <h3 className="text-[16px] mb-2">Specifications</h3>

                {specifications?.length === 0 ? (
                  <p className="text-[14px] mb-2 text-[#CECECE]">
                    No specifications added.
                  </p>
                ) : (
                  <ul className="flex flex-col gap-2">
                    {specifications
                      ?.filter((i, index) => index + 1 < seeAll)
                      ?.map((spec: string, index: number) => (
                        <SpecComponent
                          key={index}
                          setDeleted={setDeleted}
                          handleInputChange={handleInputChange}
                          index={index}
                          spec={spec}
                          setIsAnySpecEmpty={setIsAnySpecEmpty}
                          setSpecifications={setSpecifications}
                        />
                      ))}
                  </ul>
                )}
                {isAnySpecEmpty && (
                  <h3 className="text-[14px] mt-3 text-red-500">
                    Don't leave any specifications empty
                  </h3>
                )}
              </div>
              {/*Use to show less or all*/}
              <p
                onClick={() =>
                  seeAll === 2 ? setSeeAll(1000000) : setSeeAll(2)
                }
                className="w-full cursor-pointer text-right text-[14px]"
              >
                {seeAll !== 2 ? "See less" : "See All"}
              </p>
              <div className="flex gap-2">
                <input
                  className="border outline-none text-[14px] border-border px-3 w-full h-[50px] rounded-[16px] w-full h-[50px] rounded-[16px]"
                  type="text"
                  placeholder="Enter specification"
                  value={specificationInput}
                  onChange={(e) => {
                    setIsAnySpecEmpty(false);
                    setSpecificationInput(e.target.value);
                  }}
                />
                <button
                  className="h-[50px] flex items-center px-4 bg-[#F0F0F0] rounded-[16px] bg-prim0 ary-40text-white text-[14px] active:opacity-70"
                  onClick={(e) => {
                    e.preventDefault();
                    if (specificationInput.trim()) {
                      setSpecifications((prev) => [
                        ...prev,
                        specificationInput.trim(),
                      ]);
                      setSpecificationInput("");
                    }
                  }}
                >
                  Add
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setPageNumber(1)}
                  className="flex active:opacity-70 justify-center w-[60px] mt-3 items-center bg-text h-[46px] bg-black text-white rounded-[32px]"
                >
                  <div className="w-[20px] aspect-square">
                    <Image
                      src="/icons/upload-back-icon.svg"
                      alt="back icon"
                      height={50}
                      width={50}
                      draggable={false}
                      className="w-full h-full"
                    />
                  </div>
                </button>
                <button
                  type="submit"
                  className={`w-full active:opacity-70 flex justify-center mt-3 items-center bg-primary-400 text-[14px] h-[46px] bg-black ${isUploading ? "opacity-50 cursor-not-allowed" : "hover:bg-opacity-90"} text-white rounded-[32px]`}
                  disabled={isUploading} // Disable the button when uploading
                >
                  {loading ? (
                    <Loading />
                  ) : (
                    <div className="flex justify-center gap-2 items-center">
                      Save{" "}
                      <div className="w-[16px] aspect-square">
                        <Image
                          src="/icons/button-upload-icon.svg"
                          alt="back icon"
                          height={50}
                          width={50}
                          draggable={false}
                          className="w-full h-full"
                        />
                      </div>
                    </div>
                  )}
                </button>
              </div>
            </section>
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              if (deleted.spec.length > 0) {
                setSpecifications((prev) =>
                  prev.toSpliced(deleted.index, 0, deleted.spec),
                );
              }

              setDeleted((prev) => ({ ...prev, spec: "" }));
            }}
            className={`fixed ${deleted.spec ? "top-20" : "-top-300"} bottom-10 text-black transition-all ease-in-out duration-800 left-[50%] bg-white font-medium cursor-pointer shadow-[0_0_16px_rgba(189,189,189,0.25)] translate-x-[-50%] flex items-center text-[16px] justify-center px-8 h-fit flex gap-2 py-4 rounded-[32px]`}
          >
            <Icon size={20} src="/icons/undo-icon.svg" alt="undo icon" />
            Undo
          </button>
        </form>
      )}
    </div>
  );
};

export default EditProductMain;
