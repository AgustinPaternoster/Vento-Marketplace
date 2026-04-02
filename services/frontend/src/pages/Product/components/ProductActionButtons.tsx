import { ButtonPrimary } from "../../../components/ButtonPrimary";
import type { ProductActionButtonsProps } from "../types";

export const ProductActionButtons = ({ onBuy, onOffer, onContact, isCreatingChat }: ProductActionButtonsProps) => (
  <div className="flex flex-col gap-3 mb-12">
    <ButtonPrimary
      className="w-full !rounded-full py-4 text-lg shadow-md hover:shadow-lg transition-all active:scale-95"
      onClick={onBuy}
    >
      Comprar
    </ButtonPrimary>

    <ButtonPrimary
      onClick={onOffer}
      className="w-full !rounded-full py-3.5 !bg-white !text-blue-600 border-2 border-blue-600 transition-all hover:!bg-blue-50"
    >
      Hacer oferta
    </ButtonPrimary>

    <ButtonPrimary
      onClick={onContact}
      disabled={isCreatingChat}
      className="w-full !rounded-full py-3.5 !bg-gray-100 !text-gray-800 border-2 border-gray-300 hover:!bg-gray-200 transition-all active:scale-[0.98] mt-2"
    >
      {isCreatingChat ? "Cargando..." : "Contactar al vendedor"}
    </ButtonPrimary>
  </div>
);
