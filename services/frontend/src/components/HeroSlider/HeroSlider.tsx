import  { useState, useEffect, useCallback} from 'react';

const SLIDES = [
  {
    id: 1,
    title: "Find everything you need",
    subtitle: "The best second-hand marketplace in your pocket.",
    cta: "Start Buying",
    bgColor: "bg-teal-500",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 2,
    title: "Give your items a second life",
    subtitle: "Sell what you don't use in less than a minute.",
    cta: "Start Selling",
    bgColor: "bg-indigo-600",
    image: "https://images.unsplash.com/photo-1510672277783-ea03bdd8b602?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 3,
    title: "Exhibit what is valuable for you",
    subtitle: "Just to be sure it arrives in good hands",
    cta: "Start Selling",
    bgColor: "bg-indigo-600",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
];

export const HeroSlider = () => {

  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);

    return () => clearInterval(timer);
  }, [current, nextSlide]); 

  const goToSlide = (index: number) => {
    setCurrent(index); 
  };

  return (
    <div className="relative w-full h-[400px] md:h-[300px] overflow-hidden bg-gray-100">
      {SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out flex items-center ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <div className="absolute inset-0">
            <img src={slide.image} className="w-full h-full object-cover" alt={slide.title} />
            <div className="absolute inset-0 bg-black/40" />
          </div>

          <div className="relative z-20 max-w-5xl mx-auto px-6 text-white">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 animate-fade-in-up">
              {slide.title}
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-100 max-w-xl">
              {slide.subtitle}
            </p>
            <button className="px-4 py-1 bg-[var(--color-primary)] hover:bg-[var(--color-primary)] text-white font-bold rounded-full transition-all transform hover:scale-105 shadow-lg">
              {slide.cta}
            </button>
          </div>
        </div>
      ))}

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goToSlide(i)}
            className={`h-2 rounded-full transition-all ${
              current === i ? "w-8 bg-white" : "w-2 bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};