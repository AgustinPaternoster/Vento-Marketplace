import { Link } from "react-router";
import { ButtonPrimary } from "../../components/ButtonPrimary";
import { ChatModal } from "../../components/chatModal";
import { Map } from "../../components/Map";
import { useProductPage } from "./useProductPage";

export const Product = () => {
  const {
    data,
    isChatOpen,
    setIsChatOpen,
    conversationId,
    isCreatingChat,
    handleOpenChat,
  } = useProductPage();

  if (!data) return null;

  const {
    id,
    title,
    description,
    priceFormatted,
    category,
    location,
    hasExactLocation,
    images,
    seller,
  } = data;

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <div className="flex flex-col md:flex-row gap-8 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="w-full md:w-2/3 flex flex-col gap-6">
          <div className="w-full aspect-square md:aspect-[4/3] bg-gray-50 rounded-xl overflow-hidden flex items-center justify-center border border-gray-100">
            <img src={images[0]} alt={title} className="w-full h-full object-contain p-4" />
          </div>

          <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Descripción del producto</h3>
            <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{description}</p>
          </div>

          <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-bold text-gray-900">
              {hasExactLocation ? "Ubicación del producto" : "Ubicación aproximada"}
            </h3>
            <Map latitude={location.lat} longitude={location.lng} className="border border-gray-200" />
          </div>
        </div>

        <div className="w-full md:w-1/3 flex flex-col pt-2">
          <div className="mb-3">
            {category?.name && (
              <span className="inline-flex items-center rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700 ring-1 ring-inset ring-green-600/20">
                {category.name}
              </span>
            )}
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
          <p className="text-4xl font-extrabold text-blue-600 mb-6">{priceFormatted}</p>

          <hr className="border-gray-100 mb-6" />

          <div className="flex flex-col gap-3 mb-12">
            <ButtonPrimary
              className="w-full !rounded-full py-4 text-lg shadow-md hover:shadow-lg transition-all active:scale-95"
              onClick={() => alert("¡Iniciando pasarela de pago!")}
            >
              Comprar
            </ButtonPrimary>

            <ButtonPrimary
              onClick={() => alert("¡Abriendo negociador de precio!")}
              className="w-full !rounded-full py-3.5 !bg-white !text-blue-600 border-2 border-blue-600 transition-all hover:!bg-blue-50"
            >
              Hacer oferta
            </ButtonPrimary>

            <ButtonPrimary
              onClick={handleOpenChat}
              disabled={isCreatingChat}
              className="w-full !rounded-full py-3.5 !bg-gray-100 !text-gray-800 border-2 border-gray-300 hover:!bg-gray-200 transition-all active:scale-[0.98] mt-2"
            >
              {isCreatingChat ? "Cargando..." : "Contactar al vendedor"}
            </ButtonPrimary>
          </div>

          <Link
            to={`/user/${seller.id}`}
            className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 bg-gray-50/50 hover:bg-gray-50 transition-colors mb-8 group cursor-pointer"
          >
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-xl">
              {seller.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{seller.name}</h4>
              <p className="text-sm text-gray-500">{seller.memberSince}</p>
            </div>
          </Link>
        </div>
      </div>

      {isChatOpen && conversationId && (
        <ChatModal
          seller={seller}
          productId={id}
          conversationId={conversationId}
          onClose={() => setIsChatOpen(false)}
        />
      )}
    </div>
  );
};
