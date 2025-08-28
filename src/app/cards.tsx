import Image from "next/image";

interface CardProps {
  image: string;
  title: string;
  author: string;
  description: string;
}

export default function Cards({
  image,
  title,
  author,
  description,
}: CardProps) {
  return (
    <button className=" text-black flex items-center justify-center gap-4 mt-3 bg-white rounded-2xl w-70 h-35 
                   active:bg-[#f5f7f9] active:text-white transition">
      <Image
        src={image}
        alt=""
        width={100}
        height={0}
        className=" mb-5 w-25 h-30 ml-2 rounded-2xl mt-6"
      />
      <div className=" flex flex-col items-start text-left">
        <h2 className=" text-lg font-semibold mb-1 text-black">{title}</h2>
        <p className=" text-sm text-gray-600 mb-1 ">{author}</p>
        <p className=" text-xs text-gray-950">{description}</p>
      </div>
    </button>
  );
}
