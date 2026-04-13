import { useFavorites } from "../../../contexts/FavoritesContext";
import { ActionButton } from "./ActionButton";
import { FavoriteIcon } from "../../../components/ProductCard/assets/FavoriteIcon";
import { mapProductDetailToProduct } from "../utils";
import type { ProductActionButtonsProps } from "../types";

export const ProductActionButtons = ({
  product,
  onOffer,
  onContact,
  onEdit,
  onDelete,
  onReserve,
  onSell,
  isCreatingChat,
  isReserving = false,
  isSelling = false,
  isOwner,
  favoritesCount = 0,
}: ProductActionButtonsProps) => {
  const { isFavorite: isFavoriteContext, toggleFavorite } = useFavorites();
  const isFavorite = isFavoriteContext(product.id);

  const handleToggleFavorite = () => {
    const productForFavorites = mapProductDetailToProduct(product, isFavorite);
    toggleFavorite(productForFavorites);
  };

  if (isOwner) {
    const isReserved = product.state === "reserved";
    const isSold = product.state === "sold";

    return (
      <div className="flex flex-col gap-3 mb-12">
        <ActionButton onClick={onEdit} variant="primary">
          Editar anuncio
        </ActionButton>

        <ActionButton onClick={onReserve} disabled={isSold || isReserving} variant="outline">
          {isReserving ? "Actualizando..." : isReserved ? "Quitar reserva" : "Marcar como reservado"}
        </ActionButton>

        <ActionButton onClick={onSell} disabled={isSold || isSelling} variant="secondary">
          {isSelling ? "Procesando..." : isSold ? "Producto vendido" : "Marcar como vendido"}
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

  const isSold = product.state === "sold";

  return (
    <div className="flex flex-col gap-3 mb-12">
      <ActionButton onClick={onOffer} variant="primary" disabled={isSold}>
        {isSold ? "Producto vendido" : "Hacer oferta"}
      </ActionButton>
      
      <ActionButton 
        onClick={onContact} 
        disabled={isCreatingChat || isSold} 
        variant="outline"
      >
        {isCreatingChat ? "Cargando..." : isSold ? "No disponible" : "Contactar al vendedor"}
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
