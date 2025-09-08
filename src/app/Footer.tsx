const partners = ["FSAU", "INCM", "Ministerio da Educacao", "MozLearn", "Kripthon Tech"];
const explore = ["Design", "Recursos de desenvolvimento", "Sistemas de design", "Recursos de colaboração"];
const resources = ["Blog", "Melhores práticas", "Cores", "Suporte"];

export default function Footer() {
  return (
    <div className="flex bg-[#3267AA] gap-20 h-[200px] text-white px-20">
      <FooterColumn title="Parceiros" items={partners} />
      <FooterColumn title="Explore" items={explore} />
      <FooterColumn title="Recursos" items={resources} />
    </div>
  );
}

function FooterColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="flex flex-col mt-5">
      <p className="mb-5 font-bold">{title}</p>
      {items.map((item) => (
        <p key={item}>{item}</p>
      ))}
    </div>
  );
}
