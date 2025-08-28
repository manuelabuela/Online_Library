import Image from "next/image";
import Cards from "./cards";
import Cards_01 from "./cards_01";
import SlideShow from "./slideShow";

export default function Home() {
  return (
    <div className=" ml-5">
      <div className="fixed top-0 left-0 w-full h-20 bg-white flex items-center px-4 z-50">
        <Image
          src="/images/Library-icon.png"
          alt=""
          width={100}
          height={0}
          className=" w-20 h-20"
        />
        <button
          type="button"
          className=" flex ml-26.5 rounded-lg h-8 w-70 mt-5 text-sm"
          style={{ backgroundColor: "#f5f7f9" }}
        >
          <p className=" flex justify-start ml-3 mt-1.5 text-gray-300">
            Pesquise seus livros
          </p>
          <Image
            src="/images/search.png"
            alt=""
            width={100}
            height={0}
            className="w-5 h-5 ml-16 mt-1.5"
          />
        </button>

        <div className=" flex ml-[55%]">
          <Image
            src="/images/twitter.png"
            alt=""
            width={100}
            height={0}
            className="w-5 h-5 ml-10 mt-1.5"
          />
          <Image
            src="/images/whatsapp (4).png"
            alt=""
            width={100}
            height={0}
            className="w-5 h-5 ml-10 mt-1.5"
          />
          <Image
            src="/images/linkedin.png"
            alt=""
            width={100}
            height={0}
            className="w-5 h-5 ml-10 mt-1.5"
          />

          <details className="relative inline-block">
            <summary className="list-none cursor-pointer">
              <Image
                src="/images/globe (1).png"
                alt=""
                width={100}
                height={0}
                className="w-5 h-5 ml-10 mt-1.5 mr-10"
              />
            </summary>

            <div className="absolute right-0 mt-2 w-32 bg-white shadow-lg text-black rounded-xl border border-white p-2 z-50">
              <ul className="space-y-1 text-sm">
                <li className="hover:bg-gray-100 px-2 py-1 rounded cursor-pointer">
                  Português
                </li>
                <li className="hover:bg-gray-100 px-2 py-1 rounded cursor-pointer">
                  English
                </li>
                <li className="hover:bg-gray-100 px-2 py-1 rounded cursor-pointer">
                  Ronga
                </li>
                <li className="hover:bg-gray-100 px-2 py-1 rounded cursor-pointer">
                  Chope
                </li>
              </ul>
            </div>
          </details>
        </div>
      </div>
      <div className="flex w-full mt-20 ">
        <div className="w-[175px] bg-white text-left ml-3 text-gray-400">
          <p className=" flex gap-2 mt-10">
            <Image
              src="/images/home.png"
              alt=""
              width={100}
              height={0}
              className=" w-4 h-4 mt-1"
            />
            Início
          </p>
          <button className=" flex gap-2 mt-5">
            <Image
              src="/images/tap.png"
              alt=""
              width={100}
              height={0}
              className=" w-4 h-4 mt-1"
            />
            Descobrir
          </button>
          <button className=" flex gap-2 mt-5">
            <Image
              src="/images/open-book.png"
              alt=""
              width={100}
              height={0}
              className=" w-4 h-4 mt-1"
            />
            Recomendações
          </button>
          <button className=" flex gap-2 mt-5">
            <Image
              src="/images/bookmark.png"
              alt=""
              width={100}
              height={0}
              className=" w-4 h-4 mt-1"
            />
            Lista de desejos
          </button>
          <button className=" flex gap-2 mt-5">
            <Image
              src="/images/settings.png"
              alt=""
              width={100}
              height={0}
              className=" w-4 h-4 mt-1"
            />
            Definições
          </button>
          {/* <div className=" flex flex-col h-100 mt-10 w-[90%] bg-[#3267AA] text-white rounded-xl">
            <p className=" mb-3 ml-1 font-semibold mt-2">Parceiros</p>
            <div className=" ml-3 mt-2 text-xs flex flex-col gap-y-2">
              <p>FSAU</p>
              <p>INCM</p>
              <p>Ministerio da Educacao</p>
              <p>MozLearn</p>
              <p>Kripthon Tech</p>
            </div>
          </div> */}
        </div>
        <div className="flex-1 text-center bg-[#f5f7f9] h-[100%]">
          <div className="relative w-[95%] h-[300px] mt-5 mb-5">
            <SlideShow />
            <div className="relative z-10">
              <h1 className="text-white">Texto por cima</h1>
            </div>
          </div>
          <div className="bg-white rounded-xl w-[95%] h-[300px] ml-5 mt-2 p-3">
            <p className="w-full text-black font-bold text-left">Recomendado</p>
            <div className="flex gap-4 w-full h-full justify-center">
              <Cards_01
                image="/images/livro_1.webp"
                title="Como escolher a carreira certa"
                author="Natasha Esteves"
                description="Pesquisas apontam que 72% dos brasileiros estão infelizes com suas vidas profissionais e 59% dos estudantes de cursos de graduação desistem do curso que escolheram"
              />
              <Cards_01
                image="/images/livro_2.jpg"
                title="O universo da programação"
                author="Alura"
                description="Desenvolvimento de software não é mais somente uma área de trabalho, mas um verdadeiro universo em constante expansão."
              />
            </div>
          </div>
          <div className=" mt-3 bg-white rounded-xl w-[95%] h-[400px] ml-5 flex flex-col mb-30">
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
            <div className=" text-black flex items-start ml-5">
              <p>Mais...</p>
            </div>
          </div>
        </div>
        <div
          className=" text-right w-[20%] h-[600px]"
          style={{ backgroundColor: "#FFFF" }}
        >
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
            src="/images/flat_char.png"
            alt="Flat-Character"
            width={300}
            height={0}
            className=" w-120 h-120 mt-10"
          />
        </div>
      </div>

      <div className=" flex bg-[#3267AA] gap-20 h-[200px] text-white">
        <div className=" flex flex-col mt-5 ml-52">
           <p className=" mb-5 font-bold">Parceiros</p>
              <p>FSAU</p>
              <p>INCM</p>
              <p>Ministerio da Educacao</p>
              <p>MozLearn</p>
              <p>Kripthon Tech</p>
        </div>
         <div className=" flex flex-col mt-5">
          <p className=" mb-5 font-bold">Explore</p>
          <p>Design</p>
          <p>Recursos de desenvolvimento</p>
          <p>sistemas de design</p>
          <p>Recursos de colaboração</p>
        </div>
        <div className=" flex flex-col mt-5">
          <p className=" mb-5 font-bold">Recursos</p>
          <p>Blog</p>
          <p>melhores práticas</p>
          <p>Cores</p>
          <p>Suporte</p>
        </div>
      </div>
    </div>
  );
}
