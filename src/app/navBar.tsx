import Image from "next/image";
import LanguageMenu from "./LanguageMenu";
import SearchBar from "./SearchBar";

export default function navbar() {
  return (
    <div className="fixed top-0 left-0 w-full h-20  bg-white flex items-center px-4 z-50">
      <Image
        src="/images/Library-icon.png"
        alt="Ícone da biblioteca"
        width={80}
        height={80}
      />

      <SearchBar placeholder="Pesquise seus livros"/>

      <div className="flex ml-auto items-center gap-6">
        {["twitter", "whatsapp (4)", "linkedin"].map((icon, i) => (
          <Image
            key={i}
            src={`/images/${icon}.png`}
            alt={`Ícone ${icon}`}
            width={20}
            height={20}
          />
        ))}
        <LanguageMenu />
      </div>
    </div>
  );
}
