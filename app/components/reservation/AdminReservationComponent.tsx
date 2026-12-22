import { IReservation } from "@/models/Reservation";
import ProgressBtnComp from "../usersReservations/ProgressBtnComp";
import Modal from "../Modal";
import { useState } from "react";
import api from "@/libs/api";
import { useRouter } from "next/navigation";
import ButtonIcon from "../admin/ButtonIcon";
import Completeodal from "../CompleteModal";

interface ChildProps {
  reservation: IReservation;
  selectedFilter: string;
}

const progressBtns = [
  {
    label: "pending",
    iconUrl: "/icons/pending.svg",
    color: "#595959",
  },
  {
    label: "success",
    iconUrl: "/icons/success.svg",
    color: "#2db92d",
  },
  {
    label: "cancelled",
    iconUrl: "/icons/cancelled.svg",
    color: "#ff2a00",
  },
  {
    label: "unknown",
    iconUrl: "",
    color: "#dddddd",
  },
];

const AdminOrderComponent = ({ reservation, selectedFilter }: ChildProps) => {
  const router = useRouter();
  const orderedAt = new Date(reservation?.createdAt);
  //getting present btn
  const progressBtn = progressBtns.find(
    (el) => el.label === reservation?.status.at(-1),
  );

  //variable to open and close delete modal
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);

  //variable for complete modal
  const [isCompleteModalOpen, setIsCompleteModalOpen] = useState(false);

  //cancel order api
  const cancelReservationApi = (type: string) => {
    api
      .put(`/api/reservation/cancel/${reservation?._id}`, {
        reservationId: reservation?._id,
        operationType: type,
      })
      .then((res) => {
        if (res.data.status === "okay") {
          setIsCancelModalOpen(false);
          setIsCompleteModalOpen(false);
          router.refresh();
        } else {
        }
      })
      .catch((error) => {
        console.log("Error", error);
      });
  };

  const fallBack = progressBtns.at(-1);
  return (
    <>
      <div
        className={`w-full gap-[28px] text-[14px] p-4 bg-white border rounded-[32px] min-h-60 ${selectedFilter === "all" || selectedFilter === progressBtn.label ? "flex" : "hidden"} flex-col justify-start border-sypher-light-border`}
      >
        <Modal
          title={
            reservation?.status.at(-1) === "cancelled"
              ? "Restart reservation!"
              : "Cancel reservation!!"
          }
          subTitle={
            reservation?.status.at(-1) === "cancelled"
              ? "You are about to restart reservation"
              : "Are you sure you want to cancel reservation?"
          }
          cancelButtonTitle={
            reservation?.status.at(-1) === "cancelled" ? "Cancel" : "No"
          }
          actionButtonTitle={
            reservation?.status.at(-1) === "cancelled" ? "Restart" : "Cancel"
          }
          api={cancelReservationApi}
          isDeleteModalOpen={isCancelModalOpen}
          setIsDeleteModalOpen={setIsCancelModalOpen}
        />

        <Completeodal
          title={"Complete Sale"}
          subTitle={
            "By taking this action you're identifying that reservation has been paid for and collected"
          }
          actionButtonTitle={"Complete"}
          api={cancelReservationApi}
          isCompleteModalOpen={isCompleteModalOpen}
          setIsCompleteModalOpen={setIsCompleteModalOpen}
        />
        {/*<div className="border-b text-md mb-3 border-b-sypher-light-border">
          {`Order ID - ${order?._id}`}
        </div>*/}
        <section className="flex w-full items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-11 aspect-square flex items-center justify-center bg-[#f2f2f2] rounded-full">
              <ButtonIcon size={24} icon="/icons/admin-icon.svg" />
            </div>
            <div className="flex flex-col">
              <div className="w-full text-[16px] text-text font-semibold flex items-center">
                {reservation.name}
              </div>
              <div className="w-full text-[12px] flex items-center text-[#b4b4b4]">
                {reservation.email}
              </div>
            </div>
          </div>

          <ProgressBtnComp
            label={progressBtn ? progressBtn?.label : fallBack.label}
            colour={progressBtn ? progressBtn?.color : fallBack.color}
            iconUrl={progressBtn ? progressBtn?.iconUrl : "/icons"}
          />
        </section>

        <section className="flex rounded-[16px] flex-col border-border">
          <div className="w-full justify-between flex items-center">
            <div className="text-[#868686]">Product Name:</div>
            <div className="font-semibold">{reservation.productName}</div>
          </div>
          <div className="w-full justify-between flex items-center">
            <div className="text-[#868686]">Total Price:</div>
            <div className="font-semibold">{`₦${reservation.price},000.00`}</div>
          </div>
          <div className="w-full justify-between flex items-center">
            <div className="text-[#868686]">Quantity:</div>
            <div className="font-semibold">{`${reservation.qty}`}</div>
          </div>
          <div className="w-full justify-between flex items-center">
            <div className="text-[#868686]">Date Ordered:</div>
            <div className="font-semibold">{`${orderedAt.toLocaleDateString(
              "en-GB",
            )}`}</div>
          </div>
        </section>
        <section className="w-full flex gap-4 justify-start">
          <button
            onClick={() => setIsCompleteModalOpen(true)}
            className={`px-10 ${reservation?.status.at(-1) === "success" ? "hidden" : "flex"} items-center cursor-pointer h-[31px] text-[12px] bg-text text-white rounded-[16px]`}
          >
            complete
          </button>
          <button
            onClick={() => setIsCancelModalOpen(true)}
            className={`px-10 ${reservation?.status.at(-1) === "success" ? "hidden" : "flex"} items-center cursor-pointer h-[31px] text-[12px] bg-primary-400 text-white rounded-[16px]`}
          >
            {reservation?.status.at(-1) === "cancelled" ? "Restart" : "cancel"}
          </button>
        </section>
      </div>
    </>
  );
};

export default AdminOrderComponent;
