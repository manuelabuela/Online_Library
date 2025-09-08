import Image from "next/image";

const languages = ["Português", "English", "Ronga", "Chope"];

export default function LanguageMenu() {
  return (
    <details className="relative inline-block">
      <summary className="list-none cursor-pointer">
        <Image
          src="/images/globe (1).png"
          alt="Seleção de idioma"
          width={20}
          height={20}
          className="ml-2"
        />
      </summary>
      <div className="absolute right-0 mt-2 w-32 bg-white shadow-lg text-black rounded-xl p-2 z-50">
        <ul className="space-y-1 text-sm">
          {languages.map((lang) => (
            <li
              key={lang}
              className="hover:bg-gray-100 px-2 py-1 rounded cursor-pointer"
            >
              {lang}
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}
