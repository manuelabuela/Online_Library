import Image from "next/image";

export default function SearchBar({ placeholder }: { placeholder: string }) {
  return (
    <button
      type="button"
      className="flex ml-6 rounded-lg h-8 w-72 mt-5 text-sm items-center px-3 ml-28 bg-[#f5f7f9]"
    >
      <p className="text-gray-400 flex-grow">{placeholder}</p>
      <Image
        src="/images/search.png"
        alt="Pesquisar"
        width={20}
        height={20}
      />
    </button>
  );
}
