import { useState } from "react";
import { useNavigate } from "react-router";
import { ChatModal } from "../../components/chatModal";
import { useProductPage } from "./useProductPage";
import { ProductGallery } from "./components/ProductGallery";
import { ProductDescription } from "./components/ProductDescription";
import { ProductLocation } from "./components/ProductLocation";
import { ProductSidebarInfo } from "./components/ProductSidebarInfo";
import { ProductActionButtons } from "./components/ProductActionButtons";
import { SellerPreview } from "./components/SellerPreview";
import { Breadcrumbs } from "./components/Breadcrumbs";
import { useAuth } from "../../contexts/AuthContext";

export const Product = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const {
    data,
    isChatOpen,
    setIsChatOpen,
    conversationId,
    isCreatingChat,
    handleOpenChat,
    isOwner: isOwnerFromHook, // Extraemos el isOwner del hook si existe
    handleSendOffer, 
  } = useProductPage();

  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const [offerAmount, setOfferAmount] = useState<string>("");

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

  // Priorizamos la comprobación de usuario para determinar si es dueño
  const isOwner = user?.id === seller.id || isOwnerFromHook;

  const handleContactSeller = async () => {
    await handleOpenChat();
    setIsChatOpen(false); 
    navigate("/chat");
  };

  const submitOffer = async () => {
    const amount = Number(offerAmount);
    if (amount > 0 && handleSendOffer) {
      await handleSendOffer(amount);
      setIsOfferModalOpen(false);
      setOfferAmount("");
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <Breadcrumbs category={category} productTitle={title} />
      <div className="flex flex-col md:flex-row gap-8 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        
        {/* Main Content Column */}
        <div className="w-full md:w-2/3 flex flex-col gap-6">
          <ProductGallery images={images} title={title} />
          <ProductDescription description={description} />
          <ProductLocation 
            latitude={location.lat} 
            longitude={location.lng} 
            hasExactLocation={hasExactLocation} 
          />
        </div>

        {/* Sidebar Column */}
        <div className="w-full md:w-1/3 flex flex-col pt-2">
          <ProductSidebarInfo 
            title={title} 
            priceFormatted={priceFormatted} 
            categoryName={category?.name} 
          />
          
          <ProductActionButtons 
            product={data}
            onBuy={() => console.log("Abriendo flujo de compra...")}
            onReserve={handleOpenChat} 
            onOffer={() => setIsOfferModalOpen(true)}
            onContact={handleContactSeller}
            onEdit={() => navigate(`/products/edit/${id}`)}
            onDelete={() => console.log("Eliminando...")}
            isCreatingChat={isCreatingChat}
            isOwner={isOwner}
          />

          <SellerPreview 
            id={seller.id} 
            name={seller.name} 
            memberSince={seller.memberSince} 
          />
        </div>
      </div>

      {/* The floating Chat Modal */}
      {isChatOpen && conversationId && (
        <ChatModal
          seller={seller}
          productId={id}
          conversationId={conversationId}
          onClose={() => setIsChatOpen(false)}
        />
      )}

      {/* Pop-up for submitting an offer */}
      {isOfferModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white p-6 rounded-2xl w-full max-w-sm shadow-xl">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Hacer una Oferta</h3>
            <p className="text-sm text-slate-500 mb-6">
              Introduce la oferta para {seller.name}.
            </p>
            
            <div className="relative mb-6">
              <input
                type="number"
                value={offerAmount}
                onChange={(e) => setOfferAmount(e.target.value)}
                placeholder="0.00"
                className="w-full border border-slate-300 rounded-xl p-3 pr-8 text-lg focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none"
                autoFocus
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">
                €
              </span>
            </div>

            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setIsOfferModalOpen(false)}
                className="px-5 py-2.5 text-sm font-semibold text-slate-600 bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={submitOffer}
                disabled={!offerAmount || Number(offerAmount) <= 0 || isCreatingChat}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-teal-600 rounded-xl hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Enviar Oferta
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};