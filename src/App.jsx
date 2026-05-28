import { useMemo, useState } from "react";
import {
  Search,
  ShoppingCart,
  Home,
  Sparkles,
  ChevronRight,
  Wallet,
  SlidersHorizontal,
} from "lucide-react";
import "./index.css";

const budgets = ["ทั้งหมด","10-50", "50-100", "100-200", "200-300", "300+"];

const categories = [
  "ทั้งหมด",
  "ซักผ้า",
  "ทำความสะอาด",
  "เครื่องปรุง",
  "ของใช้ในครัว",
  "แพ็กคุ้ม",
];

const products = [
 {
  name: "น้ำปลาแท้ ตราทิพรส 700 มล.",
  category: "เครื่องปรุง",
  budget: "10-50",
  price: 29.5,
  tag: "คู่ครัวไทย ใช้ปรุงอาหารได้ทุกเมนู",
  image: "/images/tiparos-fishsauce.png",
  link: "https://www.7eleven.co.th/",
},
{
  name: "ผงชูรส อายิโนะโมะโต๊ะ ตราถ้วยแดง 72 กรัม",
  category: "เครื่องปรุง",
  budget: "10-50",
  price: 10,
  tag: "เพิ่มความกลมกล่อมทุกจานอาหาร",
  image: "/images/ajinomoto.png",
  link: "https://www.7eleven.co.th/",
},
{
  name: "ผงปรุงอาหาร รสหมู ตรารสดี 155 กรัม",
  category: "เครื่องปรุง",
  budget: "10-50",
  price: 27,
  tag: "ตัวช่วยเพิ่มรสชาติเมนูโปรด",
  image: "/images/rosdee-pork.png",
  link: "https://www.7eleven.co.th/",
},
{
  name: "น้ำปลาร้าต้มสุกปรุงรส ตราแม่บุญล้ำ 400 มล.",
  category: "เครื่องปรุง",
  budget: "10-50",
  price: 31,
  tag: "แซ่บนัว เหมาะกับเมนูอีสาน",
  image: "/images/plara-maeboonlam.png",
  link: "https://www.7eleven.co.th/",
},
{
  name: "ซอสหอยนางรม ตราแม่ครัว 300 มล.",
  category: "เครื่องปรุง",
  budget: "10-50",
  price: 38,
  tag: "ผัดหอม อร่อย กลมกล่อม",
  image: "/images/oyster-sauce.png",
  link: "https://www.7eleven.co.th/",
},
{
  name: "พริกขี้หนูสวนป่น ตราไร่ทิพย์ 100 กรัม",
  category: "เครื่องปรุง",
  budget: "10-50",
  price: 30,
  tag: "เพิ่มความเผ็ดจัดจ้านทุกเมนู",
  image: "/images/chili-powder.png",
  link: "https://www.7eleven.co.th/",
},
{
  name: "แอทแทค อีซี่แฮปปี้สวีท 800 กรัม",
  category: "ซักผ้า",
  budget: "50-100",
  price: 57,
  tag: "หอมสดชื่น เหมาะกับผ้าประจำวัน",
  image: "/images/attack-happy-sweet-800.png",
  link: "https://www.7eleven.co.th/",
},
{
  name: "แอทแทค อีซี่เซ็กซี่สวีท 800 กรัม",
  category: "ซักผ้า",
  budget: "50-100",
  price: 57,
  tag: "กลิ่นหอมติดผ้า ใช้งานทุกวัน",
  image: "/images/attack-sexy-sweet-800.png",
  link: "https://www.7eleven.co.th/",
},
{
  name: "เปา ซุปเปอร์ซอฟท์ 900 กรัม",
  category: "ซักผ้า",
  budget: "50-100",
  price: 57,
  tag: "ผ้านุ่ม กลิ่นหอม คุ้มค่า",
  image: "/images/pao-super-soft-900.png",
  link: "https://www.7eleven.co.th/",
},
{
  name: "ผงซักฟอกแอทแทค ชาร์มมิ่งโรมานซ์ 800 กรัม",
  category: "ซักผ้า",
  budget: "50-100",
  price: 94,
  tag: "กลิ่นหอมพรีเมียม ซักสะอาด",
  image: "/images/attack-romance-800.png",
  link: "https://www.7eleven.co.th/",
},
{
  name: "บรีสเอกเซล 2400 กรัม",
  category: "แพ็กคุ้ม",
  budget: "200-300",
  price: 229,
  tag: "แพ็กใหญ่ ซื้อตุนคุ้มกว่า",
  image: "/images/breeze-excel-2400.png",
  link: "https://www.7eleven.co.th/",
},
{
  name: "บรีสเอกเซลซิกเนเจอร์ ชมพู 2400 กรัม",
  category: "แพ็กคุ้ม",
  budget: "200-300",
  price: 229,
  tag: "หอมติดผ้ายาวนาน แพ็กประหยัด",
  image: "/images/breeze-signature-pink-2400.png",
  link: "https://www.7eleven.co.th/",
},
{
  name: "แอทแทคอีซี่แฮปปี้สวีท 2500 กรัม",
  category: "แพ็กคุ้ม",
  budget: "100-200",
  price: 155,
  tag: "ขนาดใหญ่ ใช้ได้นาน คุ้มค่า",
  image: "/images/attack-happy-sweet-2500.png",
  link: "https://www.7eleven.co.th/",
},
];

export default function App() {
  const [selectedBudget, setSelectedBudget] = useState("ทั้งหมด");
  const [selectedCategory, setSelectedCategory] = useState("ทั้งหมด");
  const [searchText, setSearchText] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchBudget =
        selectedBudget === "ทั้งหมด" || product.budget === selectedBudget;

      const matchCategory =
        selectedCategory === "ทั้งหมด" || product.category === selectedCategory;

      const matchSearch = product.name
        .toLowerCase()
        .includes(searchText.toLowerCase());

      return matchBudget && matchCategory && matchSearch;
    });
  }, [selectedBudget, selectedCategory, searchText]);

  return (
    <main className="min-h-screen bg-[#f4fff6] text-[#073b2a]">
      <section className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <header className="overflow-hidden rounded-[32px] bg-[#00442f] text-white shadow-xl">
          <div className="grid gap-6 p-6 md:grid-cols-[1.1fr_0.9fr] md:p-10">
            <div>
              <div className="inline-flex rounded-2xl bg-[#ff9f1c] px-4 py-2 text-sm font-black text-white">
                ALL GROCER'S
              </div>

              <h1 className="mt-5 max-w-xl text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
                All Grocer 
                <span className="text-[#7ee081]"> กลุ่มคู่บ้าน คู่ครัว  </span>
                 ตอบโจทย์ทุกคน
              </h1>

              <p className="mt-4 max-w-lg text-sm leading-6 text-white/75 sm:text-base">
                ระบบช่วยแนะนำสินค้าออลล์ โกรเซอร์ ตามช่วงราคาและหมวดสินค้า
                ลูกค้าสแกน QR แล้วเลือกงบได้ทันที
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3 max-w-xl">
                <Feature icon={<Home />} title="ของใช้ประจำบ้าน" />
                <Feature icon={<ShoppingCart />} title="เลือกตามงบ" />
                <Feature icon={<Sparkles />} title="กดสั่งต่อได้" />
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="w-full max-w-sm rounded-[32px] bg-white/10 p-4 backdrop-blur">
                <div className="rounded-[28px] bg-white p-4 text-[#073b2a] shadow-2xl">
                  <div className="rounded-[24px] bg-[#f4fff6] p-4">
                    <p className="text-xs font-bold text-[#00843d]">
                     
                    </p>
                    <h2 className="mt-1 text-xl font-black">
                       เลือกช่วงราคา เพื่อดูสินค้าที่ใช่
                    </h2>

                    <div className="mt-4 space-y-3">
                      <MiniStep number="1" text="เลือกงบประมาณ" />
                      <MiniStep number="2" text="เลือกหมวดสินค้า" />
                      <MiniStep number="3" text="กดดูสินค้าแนะนำ" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section className="mt-6 grid gap-6 lg:grid-cols-[280px_1fr]">
          <aside className="h-fit rounded-[28px] bg-white p-5 shadow-sm lg:sticky lg:top-5">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-5 w-5 text-[#00843d]" />
              <h2 className="text-lg font-black">ตัวกรองสินค้า</h2>
            </div>

            <div className="mt-5">
              <label className="text-sm font-bold">ค้นหาสินค้า</label>
              <div className="mt-2 flex h-12 items-center gap-2 rounded-2xl border border-[#d7eadc] bg-[#f8fff9] px-4">
                <Search className="h-4 w-4 text-[#00843d]" />
                <input
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="เช่น น้ำมัน, ทิชชู่"
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            <FilterGroup
              title="ช่วงราคา"
              items={budgets}
              selected={selectedBudget}
              onSelect={setSelectedBudget}
              suffix="บาท"
            />

            <FilterGroup
              title="หมวดสินค้า"
              items={categories}
              selected={selectedCategory}
              onSelect={setSelectedCategory}
            />
          </aside>

          <section>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-bold text-[#00843d]">
                  สินค้าแนะนำตามงบ
                </p>
                <h2 className="text-2xl font-black sm:text-3xl">
                  เจอสินค้า {filteredProducts.length} รายการ
                </h2>
              </div>

              <p className="text-sm text-gray-500">
                เลือกช่วงราคา และหมวดสินค้า
              </p>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.name} product={product} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="mt-5 rounded-[28px] bg-white p-10 text-center shadow-sm">
                <p className="text-xl font-black">ไม่พบสินค้า</p>
                <p className="mt-2 text-sm text-gray-500">
                  ลองเปลี่ยนช่วงราคา หมวดสินค้า หรือคำค้นหา
                </p>
              </div>
            )}
          </section>
        </section>
      </section>
    </main>
  );
}

function Feature({ icon, title }) {
  return (
    <div className="rounded-2xl bg-white/10 p-3 text-center">
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#2f963d]">
        <div className="h-5 w-5">{icon}</div>
      </div>
      <p className="mt-2 text-xs font-black leading-tight">{title}</p>
    </div>
  );
}

function MiniStep({ number, text }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#00843d] text-sm font-black text-white">
        {number}
      </div>
      <p className="text-sm font-bold">{text}</p>
    </div>
  );
}

function FilterGroup({ title, items, selected, onSelect, suffix }) {
  return (
    <div className="mt-5">
      <p className="text-sm font-bold">{title}</p>

      <div className="mt-2 flex flex-wrap gap-2">
        {items.map((item) => (
          <button
            key={item}
            onClick={() => onSelect(item)}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${
              selected === item
                ? "bg-[#00843d] text-white shadow"
                : "bg-[#edf8ef] text-[#006b3f] hover:bg-[#dff2e4]"
            }`}
          >
            {item === "ทั้งหมด" ? item : suffix ? `${item} ${suffix}` : item}
          </button>
        ))}
      </div>
    </div>
  );
}

function ProductCard({ product }) {
  return (
    <article className="group overflow-hidden rounded-[28px] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative flex h-52 items-center justify-center bg-[#f8fff9] p-4">
        <img
          src={product.image}
          alt={product.name}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      <div className="p-4">
        <p className="text-xs font-bold text-[#00843d]">{product.category}</p>

        <h3 className="mt-1 line-clamp-2 text-lg font-black text-[#073b2a]">
          {product.name}
        </h3>

        <p className="mt-2 min-h-10 text-sm text-gray-500">{product.tag}</p>

        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="text-xs text-gray-400 line-through">
              ฿{product.originalPrice}
            </p>
            <p className="text-2xl font-black text-[#c91826]">
              ฿{product.price}
            </p>
          </div>

          <span className="rounded-full bg-[#fff4d6] px-3 py-1 text-xs font-black text-[#9a6700]">
            {product.budget} บาท
          </span>
        </div>

        <a
          href={product.link}
          target="_blank"
          rel="noreferrer"
          className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#00843d] text-sm font-black text-white transition hover:bg-[#006b32]"
        >
          <Wallet className="h-4 w-4" />
          สั่งผ่านเดลิเวอรี
          <ChevronRight className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}