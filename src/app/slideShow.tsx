"use client"
import Image from "next/image";
import { useState, useEffect } from "react";

const images = [
  "/images/fundo.webp",
   "/images/livro2.png",
  "/images/livro3.png",
  "/images/livro1.png"
];

export default function SlideShow() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }, 3000); // muda a cada 3 segundos

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[300px]"> 
      <Image
        src={images[currentIndex]}
        alt="Slide"
        fill
        priority // carrega a primeira imagem logo
        quality={100} // força qualidade máxima
        sizes="100vw"
        className="absolute object-cover ml-5 border rounded-xl" // preenche o container e mantém proporção
      />
    </div>
  );
}
