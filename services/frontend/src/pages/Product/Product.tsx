import { ChatModal } from "../../components/chatModal";
import { useProductPage } from "./useProductPage";
import { ProductGallery } from "./components/ProductGallery";
import { ProductDescription } from "./components/ProductDescription";
import { ProductLocation } from "./components/ProductLocation";
import { ProductSidebarInfo } from "./components/ProductSidebarInfo";
import { ProductActionButtons } from "./components/ProductActionButtons";
import { SellerPreview } from "./components/SellerPreview";
import { Breadcrumbs } from "./components/Breadcrumbs";

export const Product = () => {
  const {
    data,
    isChatOpen,
    setIsChatOpen,
    conversationId,
    isCreatingChat,
    handleOpenChat,
    isOwner,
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
            onOffer={() => alert("¡Abriendo negociador de precio!")}
            onContact={handleOpenChat}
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
