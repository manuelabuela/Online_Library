import Navbar from "./navBar";
import Sidebar from "./SideBar";
import Footer from "./Footer";
import SlideShow from "./slideShow";
import Cards from "./cards";
import Image from "next/image";

export default function Home() {
  return (
    <div className="ml-5">
      <Navbar />
      <div className="flex w-full mt-20">
        <Sidebar />
        <div className="flex-1 text-center bg-[#f5f7f9]">
          <div className="relative w-[95%] h-[300px] mt-5 mb-5 mx-auto mr-20">
            <SlideShow />
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <h1 className="text-white text-2xl font-bold">Texto por cima</h1>
            </div>
          </div>
          <div className=" mt-3 bg-white rounded-xl w-[95%] h-[400px] ml-5 flex flex-col mb-10">
            <p className="w-full text-black font-bold text-left ml-4 mt-3">
              Livros da 8 classe
            </p>
            <div className="flex gap-4 w-full h-full justify-center">
              <Cards
                image="/images/livro_1.webp"
                title="Como escolher a carreira certa"
                author="Natasha Esteves"
                description="Pesquisasdo curso que escolheram"
              />
              <Cards
                image="/images/livro_2.jpg"
                title="O universo da programação"
                author="Alura"
                description=" um verdadeiro universo em constante expansão."
              />
              <Cards
                image="/images/livro_2.jpg"
                title="O universo da programação"
                author="Alura"
                description=" um verdadeiro universo em constante expansão."
              />
            </div>
            <div className="flex gap-4 w-full h-full justify-center">
              <Cards
                image="/images/livro_1.webp"
                title="Como escolher a carreira certa"
                author="Natasha Esteves"
                description="Pesquisasdo curso que escolheram"
              />
              <Cards
                image="/images/livro_2.jpg"
                title="O universo da programação"
                author="Alura"
                description=" um verdadeiro universo em constante expansão."
              />
              <Cards
                image="/images/livro_2.jpg"
                title="O universo da programação"
                author="Alura"
                description=" um verdadeiro universo em constante expansão."
              />
            </div>
          </div>
          
          <div className=" mt-3 bg-white rounded-xl w-[95%] h-[400px] ml-5 flex flex-col mb-10">
            <p className="w-full text-black font-bold text-left ml-4 mt-3">
              Livros da 9 classe
            </p>
            <div className="flex gap-4 w-full h-full justify-center">
              <Cards
                image="/images/livro_1.webp"
                title="Como escolher a carreira certa"
                author="Natasha Esteves"
                description="Pesquisasdo curso que escolheram"
              />
              <Cards
                image="/images/livro_2.jpg"
                title="O universo da programação"
                author="Alura"
                description=" um verdadeiro universo em constante expansão."
              />
              <Cards
                image="/images/livro_2.jpg"
                title="O universo da programação"
                author="Alura"
                description=" um verdadeiro universo em constante expansão."
              />
            </div>
            <div className="flex gap-4 w-full h-full justify-center">
              <Cards
                image="/images/livro_1.webp"
                title="Como escolher a carreira certa"
                author="Natasha Esteves"
                description="Pesquisasdo curso que escolheram"
              />
              <Cards
                image="/images/livro_2.jpg"
                title="O universo da programação"
                author="Alura"
                description=" um verdadeiro universo em constante expansão."
              />
              <Cards
                image="/images/livro_2.jpg"
                title="O universo da programação"
                author="Alura"
                description=" um verdadeiro universo em constante expansão."
              />
            </div>
          </div>
        </div>
        <div className="text-right w-[20%] h-[600px] bg-white"
         style={{ backgroundColor: "#FFFF" }}>
          <div
            style={{ backgroundColor: "#202020" }}
            className="w-[90%] h-[550px] ml-4 rounded-xl flex flex-col justify-end items-center"
          >
            <div className="flex items-center gap-2 mb-5">
              <label
                className="w-50 h-8 flex items-center px-3 rounded-2xl"
                style={{ backgroundColor: "#303030" }}
              >
                <p className="text-gray-300 text-sm">Pesquise</p>
              </label>
              <button
                type="button"
                className="rounded-full bg-white w-7 h-7 flex items-center justify-center"
              >
                <Image
                  src="/images/send.png"
                  alt=""
                  width={15}
                  height={15}
                  className="object-contain"
                />
              </button>
            </div>
          </div>
           <Image
              src="/images/crianca.png"
              alt="Flat-Character"
              width={300}
              height={0}
              className=" w-80 h-100 mt-10"
            />
        </div>
      </div>
      <Footer />
    </div>
  );
}
