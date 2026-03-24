import { useLoaderData, Link } from "react-router";

// Define the interface based on the loader's return object
interface Product {
  id: string;
  title: string;
  priceFormatted: string;
  imageUrl: string;
}

interface SellerProfileData {
  id: string;
  name: string;
  rating: number;
  reviewsCount: number;
  location: string;
  memberSince: string;
  products: Product[];
}

export const SellerProfile = () => {
  // Fetch data from the loader
  const sellerData = useLoaderData() as SellerProfileData;

  if (!sellerData) {
    console.error("No seller data received from loader.");
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-slate-500">Error cargando el perfil del vendedor.</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 md:py-12">
      
      {/* 👤 Seller Header Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 flex flex-col md:flex-row items-center md:items-start gap-6 mb-10">
        
        {/* Avatar (Fallback to initial) */}
        <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0 text-teal-600 font-bold text-4xl shadow-inner">
          {sellerData.name.charAt(0).toUpperCase()}
        </div>

        {/* Seller Info */}
        <div className="flex-1 text-center md:text-left flex flex-col justify-center">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">
            {sellerData.name}
          </h1>
          
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-slate-600 mb-4">
            {/* Rating Stars */}
            <div className="flex items-center gap-1">
              <span className="text-yellow-400 text-lg">★</span>
              <span className="font-semibold text-slate-700">{sellerData.rating}</span>
              <span>({sellerData.reviewsCount} valoraciones)</span>
            </div>
            
            <span className="hidden md:inline text-slate-300">•</span>
            
            {/* Location */}
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              <span>{sellerData.location}</span>
            </div>

            <span className="hidden md:inline text-slate-300">•</span>
            
            {/* Member Since */}
            <span>{sellerData.memberSince}</span>
          </div>
        </div>
      </div>

      {/* 📦 Seller's Products Section */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 mb-6 border-b border-slate-200 pb-2">
          Anuncios de {sellerData.name} ({sellerData.products?.length || 0})
        </h2>

        {!sellerData.products || sellerData.products.length === 0 ? (
          <div className="bg-slate-50 rounded-xl p-8 text-center border border-slate-200 border-dashed">
            <p className="text-slate-500">Este vendedor no tiene productos publicados en este momento.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {sellerData.products.map((product) => (
              <Link 
                key={product.id} 
                to={`/products/${product.id}`} // O /product/${product.id} según tus rutas
                className="group bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col relative"
              >
                {/* Product Image */}
                <div className="aspect-square w-full bg-slate-100 overflow-hidden relative flex items-center justify-center">
                  <img 
                    src={product.imageUrl} 
                    alt={product.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=400";
                    }}
                  />
                  {/* Botón de Favoritos (Recuperado de tu otra rama) */}
                  <button 
                    onClick={(e) => {
                      e.preventDefault(); // Evita que al hacer clic en el corazón se navegue al producto
                      console.log("Añadido a favoritos:", product.id);
                    }}
                    className="absolute top-3 right-3 p-1.5 bg-white/80 rounded-full text-slate-400 hover:text-rose-500 hover:bg-white transition-colors z-10"
                    title="Añadir a favoritos"
                  >
                    ♥
                  </button>
                </div>
                
                {/* Product Details */}
                <div className="p-4 flex flex-col flex-1 gap-1">
                  <p className="font-bold text-lg text-teal-600">
                    {product.priceFormatted}
                  </p>
                  <h3 className="text-slate-800 font-medium line-clamp-2 text-sm mb-2 flex-1">
                    {product.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};