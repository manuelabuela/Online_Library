import Image from "next/image";

const menuItems = [
  { label: "Início", icon: "home" },
  { label: "Descobrir", icon: "tap" },
  { label: "Recomendações", icon: "open-book" },
  { label: "Lista de desejos", icon: "bookmark" },
  { label: "Definições", icon: "settings" },
];

export default function Sidebar() {
  return (
    <div className="w-[175px] bg-white text-gray-400 ml-3 mt-20">
      {menuItems.map((item) => (
        <button key={item.label} className="flex gap-2 mt-5">
          <Image
            src={`/images/${item.icon}.png`}
            alt={item.label}
            width={16}
            height={16}
            className="mt-1"
          />
          {item.label}
        </button>
      ))}
    </div>
  );
}
