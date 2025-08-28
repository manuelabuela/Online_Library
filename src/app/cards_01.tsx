import Image from "next/image";

interface CardProps {
  image: string;
  title: string;
  author: string;
  description: string;
}

export default function Cards_01({
  image,
  title,
  author,
  description,
}: CardProps) {
  return (
    <button className="text-black flex items-center justify-center gap-4 bg-white rounded-2xl w-110 h-55 
                   active:bg-[#f5f7f9] active:text-white transition">
      <Image
        src={image}
        alt=""
        width={100}
        height={0}
        className=" mb-5 w-40 h-45 ml-2 rounded-2xl mt-6"
      />
      <div className=" flex flex-col items-start text-left">
        <h2 className=" text-lg font-semibold mb-1 text-black">{title}</h2>
        <p className=" text-sm text-gray-600 mb-1 ">{author}</p>
        <p className=" text-xs text-gray-950">{description}</p>
      </div>
    </button>
  );
}
