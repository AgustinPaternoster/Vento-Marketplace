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

  return (
    <div className="flex flex-col gap-3 mb-12">
      <ActionButton onClick={onOffer} variant="primary">
        Hacer oferta
      </ActionButton>
      
      <ActionButton 
        onClick={onContact} 
        disabled={isCreatingChat} 
        variant="outline"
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
