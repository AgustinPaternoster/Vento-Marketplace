import { useFavorites } from "../../../contexts/FavoritesContext";
import { ActionButton } from "./ActionButton";
import { FavoriteIcon } from "../../../components/ProductCard/assets/FavoriteIcon";
import { mapProductDetailToProduct } from "../utils";
import type { ProductActionButtonsProps } from "../types";

export const ProductActionButtons = ({
  product,
  onBuy,
  onReserve,
  onOffer,
  onContact,
  onEdit,
  onDelete,
  isCreatingChat,
  isOwner,
  favoritesCount = 0,
}: ProductActionButtonsProps) => {
  const { isFavorite: isFavoriteContext, toggleFavorite } = useFavorites();
  const isFavorite = isFavoriteContext(product.id);

  const handleToggleFavorite = () => {
    const productForFavorites = mapProductDetailToProduct(product, isFavorite);
    toggleFavorite(productForFavorites);
  };

  // VISTA PARA EL DUEÑO DEL PRODUCTO (Editar/Eliminar)
  if (isOwner) {
    return (
      <div className="flex flex-col gap-3 mb-12">
        <ActionButton onClick={onEdit} variant="primary">
          Editar anuncio
        </ActionButton>
        <ActionButton onClick={onDelete} variant="danger">
          Eliminar anuncio
        </ActionButton>
        <ActionButton variant="static" className="mt-2">
          Favoritos: {favoritesCount}
        </ActionButton>
      </div>
    );
  }

  // VISTA PARA EL COMPRADOR (Comprar/Reservar/Oferta/Contacto)
  return (
    <div className="flex flex-col gap-3 mb-12">
      {onBuy && (
        <ActionButton onClick={onBuy} variant="primary">
          Comprar
        </ActionButton>
      )}

      <ActionButton
        onClick={onReserve}
        variant="outline"
        className="!bg-white !text-slate-800 border-2 border-slate-800 hover:!bg-slate-50"
      >
        Reservar
      </ActionButton>

      <ActionButton onClick={onOffer} variant="outline">
        Hacer oferta
      </ActionButton>
      
      <ActionButton 
        onClick={onContact} 
        disabled={isCreatingChat} 
        variant="outline"
        className="!bg-gray-100 !text-gray-800 border-2 border-gray-300 hover:!bg-gray-200"
      >
        {isCreatingChat ? "Cargando..." : "Contactar al vendedor"}
      </ActionButton>

      <ActionButton
        onClick={handleToggleFavorite}
        variant="ghost"
        icon={<FavoriteIcon isFavorite={isFavorite} className="w-5 h-5" />}
        className="mt-2"
      >
        {isFavorite ? "Quitar de favoritos" : "Añadir a favoritos"}
      </ActionButton>
    </div>
  );
};