import { ButtonPrimary } from "../components/ButtonPrimary";
import type { ProductDetail } from "./productUtils";
import { useLoaderData, Link } from "react-router";
import { useState } from "react";
import { ChatModal } from "../components/chatModal";
import httpClient from "../utils/httpClient";
import axios from "axios";



export const Product = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const data = useLoaderData() as ProductDetail;
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [isCreatingChat, setIsCreatingChat] = useState(false);

  if (!data) return null;
  const {
    id,
    title,
    description,
    priceFormatted,
    category,
    location,
    images,
    seller,
  } = data;

  const hasCoordinates = location && typeof location.lat === 'number' && typeof location.lng === 'number';
  const mapLat = hasCoordinates ? location.lat : 41.3851;
  const mapLng = hasCoordinates ? location.lng : 2.1734;
  const mapDelta = hasCoordinates ? 0.01 : 0.03;
  const minLng = mapLng - mapDelta;
  const minLat = mapLat - mapDelta;
  const maxLng = mapLng + mapDelta;
  const maxLat = mapLat + mapDelta;
  const mapEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${minLng}%2C${minLat}%2C${maxLng}%2C${maxLat}&layer=mapnik&marker=${mapLat}%2C${mapLng}`;

  
  const handleOpenChat = async () => {
    try {
      setIsCreatingChat(true);
      console.log(`Iniciando conversación con ${seller.name} para el producto ${title} (ID: ${id})...`);
      const response = await httpClient.post('/chats', { 
      productId: id,
      productOwner: seller.id,
      });

      setConversationId(response.data.id);
      setIsChatOpen(true);
    } catch (error: unknown) {
      const errorMessage = axios.isAxiosError<{ message?: string; error?: string }>(error)
        ? error.response?.data?.message || error.response?.data?.error || error.message
        : error instanceof Error
          ? error.message
          : "Error desconocido";

      console.error(
        "Error DETALLADO al iniciar conversación:",
        axios.isAxiosError(error) ? error.response?.data || error : error
      );
      alert(`Fallo en el servidor: ${errorMessage}`);
    } finally {
      setIsCreatingChat(false);
    }
  };
  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <div className="flex flex-col md:flex-row gap-8 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        
        {/* Left column: Image and Description */}
        <div className="w-full md:w-2/3 flex flex-col gap-6">
          {/* Img */}
          <div className="w-full aspect-square md:aspect-[4/3] bg-gray-50 rounded-xl overflow-hidden flex items-center justify-center border border-gray-100">
            <img 
              src={images[0]} 
              alt={title} 
              className="w-full h-full object-contain p-4" 
            />
          </div>
          
          {/* Description */}
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Descripción del producto</h3>
            <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
              {description}
            </p>
          </div>

          {/* Map */}
          <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-bold text-gray-900">
              {hasCoordinates ? "Ubicación del producto" : "Ubicación aproximada"}
            </h3>
            <div className="h-64 w-full overflow-hidden rounded-lg bg-gray-100 border border-gray-200 z-0 relative">
              <iframe
                key={`${mapLat}-${mapLng}`}
                src={mapEmbedUrl}
                className="h-full w-full"
                title="Ubicación del producto"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>


        {/* Right column: Title, Price, Seller and Buttons */}
        <div className="w-full md:w-1/3 flex flex-col pt-2"> 
          {/* Tag category */}
          <div className="mb-3">
            {category?.name && (
              <span className="inline-flex items-center rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700 ring-1 ring-inset ring-green-600/20">
                {category.name}
              </span>
            )}
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
          <p className="text-4xl font-extrabold text-blue-600 mb-6">{priceFormatted}</p>
          
          <hr className="border-gray-100 mb-" />

          {/* Bottoms */}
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

          {/* Target from seller */}
          <Link 
            to={`/user/${seller.id}`}
            className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 bg-gray-50/50 hover:bg-gray-50 transition-colors mb-8 group cursor-pointer"
          >
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-xl">
              {seller.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                {seller.name}
              </h4>
              <p className="text-sm text-gray-500">{seller.memberSince}</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Chat Modal */}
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