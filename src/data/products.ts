export interface Product {
  id: string;
  title: string;
  price: string;
  weight: string;
  image: string;
  thumb: string;
  url: string;
  tags: string[];
  category: string;
}

// Parse price from description like "**Prix : 71€**"
function parsePrice(desc: string): string {
  const match = desc.match(/Prix\s*:\s*([\d.,]+)€/i);
  return match ? `${match[1]}€` : "N/A";
}

// Parse weight from description like "** Poids : 680g**"
function parseWeight(desc: string): string {
  const match = desc.match(/Poids\s*:\s*([\d.,?]+)g/i);
  return match ? `${match[1]}g` : "N/A";
}

// Clean title (remove emojis and special chars)
function cleanTitle(title: string): string {
  return title.replace(/^[^\w\s]+・/u, "").trim();
}

// Determine category from tags
function getCategory(tags: string[]): string {
  const tagStr = tags.join(" ").toLowerCase();
  if (tagStr.includes("chaussure") || tagStr.includes("sneakers") || tagStr.includes("shoes")) return "Chaussures";
  if (tagStr.includes("jacket") || tagStr.includes("veste") || tagStr.includes("doudoune") || tagStr.includes("coat")) return "Vestes";
  if (tagStr.includes("sweat") || tagStr.includes("pull") || tagStr.includes("hoodie")) return "Sweats";
  if (tagStr.includes("tee") || tagStr.includes("t-shirt") || tagStr.includes("shirt")) return "T-Shirts";
  if (tagStr.includes("short") || tagStr.includes("jogging") || tagStr.includes("pants") || tagStr.includes("survet")) return "Bas";
  if (tagStr.includes("casquette") || tagStr.includes("cap") || tagStr.includes("bonnet") || tagStr.includes("beanie")) return "Accessoires";
  if (tagStr.includes("bag") || tagStr.includes("sac") || tagStr.includes("wallet") || tagStr.includes("portefeuille")) return "Accessoires";
  if (tagStr.includes("phone") || tagStr.includes("pods") || tagStr.includes("éléctroniques")) return "Tech";
  return "Autres";
}

// Get brand from tags
function getBrand(tags: string[]): string {
  const brands: Record<string, string> = {
    nike: "Nike",
    jordan: "Nike",
    dior: "Dior",
    asics: "Asics",
    "stone-island": "Stone Island",
    "under armour": "Under Armour",
    under: "Under Armour",
    armour: "Under Armour",
    cp: "C.P. Company",
    company: "C.P. Company",
    stussy: "Stüssy",
    moncler: "Moncler",
    ralph: "Ralph Lauren",
    lauren: "Ralph Lauren",
    lacoste: "Lacoste",
    kenzo: "Kenzo",
    canada: "Canada Goose",
    goose: "Canada Goose",
    corteiz: "Corteiz",
    goyard: "Goyard",
    apple: "Apple",
    syna: "Syna World",
  };

  for (const tag of tags) {
    const lowerTag = tag.toLowerCase();
    if (brands[lowerTag]) return brands[lowerTag];
  }
  return "Autre";
}

export const products: Product[] = [
  {
    id: "nike-running-miler-set",
    title: "Nike Running Miler Set Pink",
    price: "71€",
    weight: "680g",
    image: "https://si.geilicdn.com/pcitem1885070908-29d5000001978942f4ad0a23111a_768_768.jpg",
    thumb: "https://si.geilicdn.com/pcitem1885070908-29d5000001978942f4ad0a23111a_768_768.jpg",
    url: "https://cnfans.com/product/?shop_type=weidian&id=7523141718&platform=weidian&shoptype=weidian&ref=4462974",
    tags: ["nike", "running", "miler", "pink", "clothes"],
    category: "Sweats"
  },
  {
    id: "under-armour-reflective-tee",
    title: "Under Armour Reflective Tee",
    price: "3.44€",
    weight: "174.72g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/7eb45fd2f929-42aa-bca9-2cfd59c634a0.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/7eb45fd2f929-42aa-bca9-2cfd59c634a0.jpg",
    url: "https://cnfans.com/product/?shop_type=ali_1688&id=801327491228&platform=ALI_1688&shoptype=ALI_1688&ref=4462974",
    tags: ["under", "armour", "tee", "reflective", "clothes"],
    category: "T-Shirts"
  },
  {
    id: "sweat-stone-island",
    title: "Sweat Stone Island",
    price: "22€",
    weight: "465g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/419ca9af7625-4056-b7dd-ed639c2c70cb.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/419ca9af7625-4056-b7dd-ed639c2c70cb.jpg",
    url: "https://cnfans.com/product/?shop_type=weidian&id=7482974519&platform=WEIDIAN&shoptype=WEIDIAN&ref=4462974",
    tags: ["stone-island", "sweat", "white", "clothes"],
    category: "Sweats"
  },
  {
    id: "asics-gel-kayano-14",
    title: "ASICS GEL-Kayano 14",
    price: "35€",
    weight: "1052g",
    image: "https://images.asics.com/is/image/asics/1202A056_109_SR_RT_GLB?$sfcc-product$&fmt=jpg&wid=683&hei=512",
    thumb: "https://images.asics.com/is/image/asics/1202A056_109_SR_RT_GLB?$sfcc-product$&fmt=jpg&wid=683&hei=512",
    url: "https://cnfans.com/product/?shop_type=weidian&id=7314014960&platform=WEIDIAN&shoptype=WEIDIAN&ref=15454468",
    tags: ["asics", "kayano", "runner", "chaussure"],
    category: "Chaussures"
  },
  {
    id: "dior-b22",
    title: "Dior B22",
    price: "110€",
    weight: "2000g",
    image: "https://img.heijiangjun.com/20251120/5645bbb9195d75d9e3b230cd944d14e5.jpg",
    thumb: "https://img.heijiangjun.com/20251120/5645bbb9195d75d9e3b230cd944d14e5.jpg",
    url: "https://cnfans.com/product?id=7407502726&platform=WEIDIAN&ref=132302",
    tags: ["dior", "b22", "luxury", "sneakers", "chaussure"],
    category: "Chaussures"
  },
  {
    id: "under-armour-reflective-shorts",
    title: "Under Armour Reflective Shorts",
    price: "3.71€",
    weight: "158.67g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/a828e970c562-4272-932b-16867cd9f40f.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/a828e970c562-4272-932b-16867cd9f40f.jpg",
    url: "https://cnfans.com/product/?shop_type=ali_1688&id=800226167157&platform=ALI_1688&shoptype=ALI_1688&ref=4462974",
    tags: ["under", "armour", "reflective", "shorts", "clothes"],
    category: "Bas"
  },
  {
    id: "cp-company-impermeable-google-jacket",
    title: "C.P. Company Impermeable Google Jacket",
    price: "42.56€",
    weight: "544.67g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/ea81572d0f32-4ae0-98bb-f894aa01e05b.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/ea81572d0f32-4ae0-98bb-f894aa01e05b.jpg",
    url: "https://cnfans.com/product/?shop_type=taobao&id=928434763021&platform=TAOBAO&shoptype=TAOBAO&ref=4462974",
    tags: ["cp", "company", "impermeable", "jacket", "clothes"],
    category: "Vestes"
  },
  {
    id: "all-jerseys",
    title: "All Jerseys Football Maillot de Foot",
    price: "3.86€",
    weight: "190g",
    image: "https://img.alicdn.com/img/ibank/O1CN01WbJX5G1V3vwYXZp46_!!2217506412598-0-cib.jpg",
    thumb: "https://img.alicdn.com/img/ibank/O1CN01WbJX5G1V3vwYXZp46_!!2217506412598-0-cib.jpg",
    url: "https://cnfans.com/product/?shop_type=ali_1688&id=853407626405&platform=ALI_1688&shoptype=ALI_1688&ref=2378700",
    tags: ["football", "maillot", "jerseys", "foot", "clothes"],
    category: "T-Shirts"
  },
  {
    id: "stussy-basic-tee",
    title: "Stüssy Basic Tee 1.1",
    price: "13.46€",
    weight: "190g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/2700ccfa0096-4eef-afeb-bd988d1b7d8e.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/2700ccfa0096-4eef-afeb-bd988d1b7d8e.jpg",
    url: "https://cnfans.com/product/?shop_type=weidian&id=7423388327&platform=weidian&shoptype=weidian&ref=4462974",
    tags: ["stussy", "1.1", "t-shirt", "tee", "clothes"],
    category: "T-Shirts"
  },
  {
    id: "stussy-dice-that-hang-tee",
    title: "Stüssy Dice That Hang Tee",
    price: "5.30€",
    weight: "275.33g",
    image: "https://si.geilicdn.com/wdseller1391271756-00e10000018e76b506f00a20e7c7_1182_1182.jpg",
    thumb: "https://si.geilicdn.com/wdseller1391271756-00e10000018e76b506f00a20e7c7_1182_1182.jpg",
    url: "https://cnfans.com/product/?shop_type=weidian&id=7230297295&platform=weidian&shoptype=weidian&ref=4462974",
    tags: ["stussy", "dice-that-hang", "t-shirt", "tee", "clothes"],
    category: "T-Shirts"
  },
  {
    id: "random-branded-wallet",
    title: "Random Branded Wallet/Card Holder",
    price: "0.86€",
    weight: "160g",
    image: "https://si.geilicdn.com/pcitem1938639726-49a000000197536b249c0a239846_1024_1024.jpg",
    thumb: "https://si.geilicdn.com/pcitem1938639726-49a000000197536b249c0a239846_1024_1024.jpg",
    url: "https://cnfans.com/product/?shop_type=weidian&id=7488687588&platform=weidian&shoptype=weidian&ref=4462974",
    tags: ["wallet", "card", "lv", "goyard", "louis", "portefeuille", "vuitton"],
    category: "Accessoires"
  },
  {
    id: "syna-world-set",
    title: "Syna World Set",
    price: "40.77€",
    weight: "1123g",
    image: "https://images.cnfans.com/1626531767394082817/inbound-water-mark/4b2cac3868f9-4652-968e-8a5a5377a195.jpg",
    thumb: "https://images.cnfans.com/1626531767394082817/inbound-water-mark/4b2cac3868f9-4652-968e-8a5a5377a195.jpg",
    url: "https://cnfans.com/product/?shop_type=weidian&id=7241091258&platform=weidian&shoptype=weidian&ref=4462974",
    tags: ["syna", "world", "set", "clothes", "pull", "sweat", "jogging"],
    category: "Sweats"
  },
  {
    id: "cp-company-beanie",
    title: "C.P. Company Bonnet",
    price: "5.98€",
    weight: "129.67g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/d1f1d3541762-4386-a1b1-526bc67b7557.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/d1f1d3541762-4386-a1b1-526bc67b7557.jpg",
    url: "https://cnfans.com/product/?shop_type=ali_1688&id=852188459720&platform=ali_1688&shoptype=ali_1688&ref=4462974",
    tags: ["cp", "company", "beanie", "bonnet", "clothes", "budget"],
    category: "Accessoires"
  },
  {
    id: "moncler-sleeveless-down-jacket",
    title: "Moncler Sleeveless Down Jacket",
    price: "22.35€",
    weight: "602g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/5de945f071ba-4fd4-ad9d-ef823870ee43.jpg?x-oss-process=image/resize,w_100,h_100",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/5de945f071ba-4fd4-ad9d-ef823870ee43.jpg",
    url: "https://cnfans.com/product/?shop_type=weidian&id=7271124691&platform=weidian&shoptype=weidian&ref=4462974",
    tags: ["moncler", "sleeveless", "down", "jacket", "clothes", "veste", "veste-sans-manche"],
    category: "Vestes"
  },
  {
    id: "ralph-lauren-shorts",
    title: "Ralph Lauren Shorts",
    price: "8.81€",
    weight: "262g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/60eb504b43b7-4063-a6ae-f71caeb6b50c.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/60eb504b43b7-4063-a6ae-f71caeb6b50c.jpg",
    url: "https://cnfans.com/product/?shop_type=ali_1688&id=892458958657&platform=ali_1688&shoptype=ali_1688&ref=4462974",
    tags: ["ralph", "lauren", "shorts", "été", "clothes"],
    category: "Bas"
  },
  {
    id: "cp-company-guitar-bag",
    title: "C.P. Company Guitar Bag",
    price: "8.13€",
    weight: "237.33g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/ce278e792c2a-4b4c-871a-6d38a63a303c.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/ce278e792c2a-4b4c-871a-6d38a63a303c.jpg",
    url: "https://cnfans.com/product/?shop_type=ali_1688&id=893358741737&platform=ali_1688&shoptype=ali_1688&ref=4462974",
    tags: ["cp", "company", "guitar", "bag", "clothes", "sac"],
    category: "Accessoires"
  },
  {
    id: "nike-solo-swoosh-sweat",
    title: "Nike Solo Swoosh Sweat",
    price: "9.47€",
    weight: "541.67g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/ed7ebab40134-48a5-8b35-a9526b3debc8.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/ed7ebab40134-48a5-8b35-a9526b3debc8.jpg",
    url: "https://cnfans.com/product/?shop_type=weidian&id=5586007089&ref=139117",
    tags: ["nike", "solo", "swoosh", "sweat", "clothes", "pull"],
    category: "Sweats"
  },
  {
    id: "canada-goose-sleeveless-down-jacket",
    title: "Canada Goose Sleeveless Down Jacket",
    price: "17.48€",
    weight: "925.33g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/7ff757d6339e-44fb-88af-e15d31106b0f.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/7ff757d6339e-44fb-88af-e15d31106b0f.jpg",
    url: "https://cnfans.com/product/?shop_type=ali_1688&id=846804383146&platform=ALI_1688&shoptype=ALI_1688&ref=4462974",
    tags: ["canada", "goose", "sleeveless", "down", "clothes", "jacket", "hiver", "veste", "sansmanche"],
    category: "Vestes"
  },
  {
    id: "ralph-lauren-swimming-shorts",
    title: "Ralph Lauren Swimming Shorts",
    price: "5.14€",
    weight: "168.22g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/6f67080315cd-4904-9007-0422fabcf6f9.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/6f67080315cd-4904-9007-0422fabcf6f9.jpg",
    url: "https://cnfans.com/product/?shop_type=ali_1688&id=893930711270&platform=ALI_1688&shoptype=ALI_1688&ref=4462974",
    tags: ["ralph", "lauren", "swimming", "short", "clothes", "piscine", "été"],
    category: "Bas"
  },
  {
    id: "under-armour-reflective-running",
    title: "Under Armour Reflective Running",
    price: "12.03€",
    weight: "231.33g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/bc2025528b78-4df7-af23-e19237a469f9.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/bc2025528b78-4df7-af23-e19237a469f9.jpg",
    url: "https://cnfans.com/product/?shop_type=weidian&id=2539460218&platform=weidian&shoptype=weidian&ref=4462974",
    tags: ["under", "armour", "reflective", "running", "clothes", "jogging", "survet"],
    category: "Bas"
  },
  {
    id: "kenzo-sweat",
    title: "Kenzo Sweat",
    price: "9.33€",
    weight: "459g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/7021d2ad833b-4db3-a8c3-edaefb3f3986.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/7021d2ad833b-4db3-a8c3-edaefb3f3986.jpg",
    url: "https://cnfans.com/product/?shop_type=weidian&id=7314635299&platform=weidian&shoptype=weidian&ref=4462974",
    tags: ["kenzo", "sweat", "hiver", "clothes"],
    category: "Sweats"
  },
  {
    id: "nike-running-windbreaker",
    title: "Nike Running Windbreaker",
    price: "13.50€",
    weight: "201g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/0f52ea14778d-4741-9f47-bd182ad6f460.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/0f52ea14778d-4741-9f47-bd182ad6f460.jpg",
    url: "https://cnfans.com/product/?shop_type=ali_1688&id=952083191522&platform=ALI_1688&shoptype=ALI_1688&ref=4462974",
    tags: ["nike", "running", "hiver", "clothes", "windbreaker", "veste", "sport"],
    category: "Vestes"
  },
  {
    id: "nike-trail-running",
    title: "Nike Trail Running",
    price: "8.38€",
    weight: "190g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/82796c80ce07-4f61-a136-2bbb567e57bd.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/82796c80ce07-4f61-a136-2bbb567e57bd.jpg",
    url: "https://cnfans.com/product/?shop_type=ali_1688&id=959941262161&platform=ALI_1688&shoptype=ALI_1688&ref=4462974",
    tags: ["nike", "running", "hiver", "clothes", "trail", "jugging", "sport", "survet"],
    category: "Bas"
  },
  {
    id: "rare-nike-running-miler",
    title: "Rare Nike Running Miler",
    price: "10.41€",
    weight: "240.07g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/56d8ea43cff7-4c92-bf11-4fa317bebd4f.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/56d8ea43cff7-4c92-bf11-4fa317bebd4f.jpg",
    url: "https://cnfans.com/product/?shop_type=ali_1688&id=922144518079&platform=ALI_1688&shoptype=ALI_1688&ref=4462974",
    tags: ["nike", "running", "hiver", "clothes", "rare", "miler", "sport"],
    category: "T-Shirts"
  },
  {
    id: "nike-kobe-6",
    title: "Nike Kobe 6",
    price: "51.06€",
    weight: "?g",
    image: "https://si.geilicdn.com/pcitem901820329211-597100000191d043b0920a2303ee_800_800.jpg",
    thumb: "https://si.geilicdn.com/pcitem901820329211-597100000191d043b0920a2303ee_800_800.jpg",
    url: "https://cnfans.com/product?id=7269348006&platform=WEIDIAN",
    tags: ["nike", "kobe", "6", "sneakers", "basketball", "basket", "chaussure"],
    category: "Chaussures"
  },
  {
    id: "nike-sacai",
    title: "Nike Sacai",
    price: "61.05€",
    weight: "?g",
    image: "https://addictsneakers.com/cdn/shop/products/ld-waffle-sacai-fragment-wolf-grey-819287.png?v=1757500147",
    thumb: "https://addictsneakers.com/cdn/shop/products/ld-waffle-sacai-fragment-wolf-grey-819287.png?v=1757500147",
    url: "https://cnfans.com/product?id=969603623940&platform=TAOBAO",
    tags: ["nike", "sacai", "sneakers", "chaussure"],
    category: "Chaussures"
  },
  {
    id: "nike-zoom-vomero-5",
    title: "Nike Zoom Vomero 5",
    price: "35.12€",
    weight: "893g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/d84cb5cfc35c-46e5-b6cf-95a4b873f0d7.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/d84cb5cfc35c-46e5-b6cf-95a4b873f0d7.jpg",
    url: "https://cnfans.com/product/?shop_type=weidian&id=6428105420&ref=166155&ref=132302",
    tags: ["nike", "zoom", "sneakers", "chaussure", "vomero", "5"],
    category: "Chaussures"
  },
  {
    id: "jordan-1-travis-low-reverse-mocha",
    title: "Jordan 1 Travis Low Reverse Mocha",
    price: "60.79€",
    weight: "1355g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/5102e97aa72b-4b4a-a57f-db57d556b80e.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/5102e97aa72b-4b4a-a57f-db57d556b80e.jpg",
    url: "https://cnfans.com/product/?shop_type=weidian&id=7285437584&ref=132302",
    tags: ["nike", "jordan", "sneakers", "chaussure", "travis", "low", "reverse", "mocha"],
    category: "Chaussures"
  },
  {
    id: "dior-b30",
    title: "Dior B30",
    price: "38.91€",
    weight: "1055g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/c82f78c158cf-4a57-8626-9a3c529d5ebf.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/c82f78c158cf-4a57-8626-9a3c529d5ebf.jpg",
    url: "https://cnfans.com/product?id=7284032794&platform=WEIDIAN",
    tags: ["dior", "b30", "sneakers", "chaussure"],
    category: "Chaussures"
  },
  {
    id: "cp-company-puffer-down-jacket",
    title: "C.P. Company Puffer/Down Jacket",
    price: "21.71€",
    weight: "726g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/cb6e89463289-4eea-86e7-98f73a4e46e7.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/cb6e89463289-4eea-86e7-98f73a4e46e7.jpg",
    url: "https://cnfans.com/product/?platform=ALI_1688&id=943310395493&ref=15454468",
    tags: ["cp", "company", "puffer", "down", "jacket", "doudoune"],
    category: "Vestes"
  },
  {
    id: "cp-company-palace-puffer-down-jacket",
    title: "C.P. Company x Palace Puffer/Down Jacket",
    price: "27.18€",
    weight: "974.83g",
    image: "https://img.alicdn.com/img/ibank/O1CN01Y0P0CA1IXAKLmBmI9_!!2220067400902-0-cib.jpg",
    thumb: "https://img.alicdn.com/img/ibank/O1CN01Y0P0CA1IXAKLmBmI9_!!2220067400902-0-cib.jpg",
    url: "https://cnfans.com/product/?platform=ALI_1688&id=955917716151&ref=15454468",
    tags: ["cp", "company", "palace", "puffer", "down", "jacket", "doudoune"],
    category: "Vestes"
  },
  {
    id: "lacoste-tee",
    title: "Lacoste Tee (budget)",
    price: "3.69€",
    weight: "212.67g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/8fb5d0ec07d4-4329-a30b-4b4ceee9a289.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/8fb5d0ec07d4-4329-a30b-4b4ceee9a289.jpg",
    url: "https://cnfans.com/product/?platform=ALI_1688&id=931815141015&ref=15454468",
    tags: ["lacoste", "budget", "t-shirt", "tee", "clothes"],
    category: "T-Shirts"
  },
  {
    id: "nike-gilets-running",
    title: "Nike Gilets Running",
    price: "18.98€",
    weight: "?g",
    image: "https://si.geilicdn.com/pcitem1990362831-2d600000019981e7829e0a210139-unadjust_702_915.png",
    thumb: "https://si.geilicdn.com/pcitem1990362831-2d600000019981e7829e0a210139-unadjust_702_915.png",
    url: "https://cnfans.com/product?platform=WEIDIAN&id=7557741729&ref=15454468",
    tags: ["nike", "gilets", "running", "tee", "clothes"],
    category: "Vestes"
  },
  {
    id: "asics-gel-nyc",
    title: "Asics Gel NYC",
    price: "39.33€",
    weight: "874.67g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/8667218cbb0c-4564-a3ee-c377b35a8e5e.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/8667218cbb0c-4564-a3ee-c377b35a8e5e.jpg",
    url: "https://cnfans.com/product?platform=weidian&id=7268595857&ref=15454468",
    tags: ["asics", "gel", "sneakers", "chaussure", "nyc"],
    category: "Chaussures"
  },
  {
    id: "air-pods-gen-3",
    title: "Air Pods Gen 3",
    price: "10.93€",
    weight: "164.42g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/db4c836df9b0-4a0e-b62b-e4752c3743c0.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/db4c836df9b0-4a0e-b62b-e4752c3743c0.jpg",
    url: "https://cnfans.com/product?platform=WEIDIAN&id=7221448057&ref=15454468",
    tags: ["air", "pods", "gen", "3", "éléctroniques", "apple"],
    category: "Tech"
  },
  {
    id: "nike-running-division",
    title: "Nike Running Division",
    price: "27.18€",
    weight: "?g",
    image: "https://si.geilicdn.com/pcitem1990362831-52d000000199870e803a0a20e273-unadjust_433_423.png",
    thumb: "https://si.geilicdn.com/pcitem1990362831-52d000000199870e803a0a20e273-unadjust_433_423.png",
    url: "https://cnfans.com/product?platform=WEIDIAN&id=7559215689&ref=15454468s",
    tags: ["nike", "running", "division", "hiver"],
    category: "Vestes"
  },
  {
    id: "nike-p6000",
    title: "Nike P6000",
    price: "42.04€",
    weight: "828g",
    image: "https://images.cnfans.com/1626531767394082817/inbound-water-mark/763084bc7166-4942-b5ac-9791983d8166.jpg",
    thumb: "https://images.cnfans.com/1626531767394082817/inbound-water-mark/763084bc7166-4942-b5ac-9791983d8166.jpg",
    url: "https://cnfans.com/product?platform=WEIDIAN&id=7245536259&ref=15454468",
    tags: ["nike", "p6000", "sneakers", "chaussure"],
    category: "Chaussures"
  },
  {
    id: "sweat-cp-company-diagonal-raised-fleece",
    title: "Sweat C.P. Company Diagonal Raised Fleece",
    price: "24.57€",
    weight: "?g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/f2f8ce210216-4105-b029-fc52d7f13bb9.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/f2f8ce210216-4105-b029-fc52d7f13bb9.jpg",
    url: "https://cnfans.com/product?platform=TAOBAO&id=967790921246&ref=15454468",
    tags: ["cp", "sweat", "black", "clothes", "company", "sweatshirt", "diagonal", "raised", "fleece"],
    category: "Sweats"
  },
  {
    id: "corteiz-carni-alcatraz-tee",
    title: "Corteiz Carni Alcatraz Tee",
    price: "10.65€",
    weight: "208g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/be22ee269eaf-4ace-9012-a1266f7ab351.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/be22ee269eaf-4ace-9012-a1266f7ab351.jpg",
    url: "https://cnfans.com/product?platform=WEIDIAN&id=7516788360&ref=15454468",
    tags: ["corteiz", "carni", "t-shirt", "tee", "clothes", "alcatraz", "été"],
    category: "T-Shirts"
  },
  {
    id: "nike-ribbed-pants",
    title: "Nike Ribbed Pants",
    price: "18.97€",
    weight: "?g",
    image: "https://si.geilicdn.com/pcitem1990362831-13ec00000199a126339e0a231177_1280_1707.jpg",
    thumb: "https://si.geilicdn.com/pcitem1990362831-13ec00000199a126339e0a231177_1280_1707.jpg",
    url: "https://cnfans.com/product?platform=WEIDIAN&id=7564189815&ref=15454468",
    tags: ["nike", "ribbed", "pants", "jogging", "clothes", "survet", "running"],
    category: "Bas"
  },
  {
    id: "nike-kd17",
    title: "Nike Kd17",
    price: "35.21€",
    weight: "?g",
    image: "https://si.geilicdn.com/pcitem901820329211-74f800000192b00c525b0a2315ef_800_800.jpg",
    thumb: "https://si.geilicdn.com/pcitem901820329211-74f800000192b00c525b0a2315ef_800_800.jpg",
    url: "https://cnfans.com/product?platform=WEIDIAN&id=7291131532&ref=15454468",
    tags: ["nike", "kd17", "sneakers", "chaussure", "basketball", "shoes", "kevin", "durant"],
    category: "Chaussures"
  },
  {
    id: "ralph-lauren-half-zip",
    title: "Ralph Lauren Half Zip",
    price: "24.29€",
    weight: "450.33g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/52bafc90f5fe-47ba-b858-8431794d6100.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/52bafc90f5fe-47ba-b858-8431794d6100.jpg",
    url: "https://cnfans.com/product?platform=WEIDIAN&id=7313250554&ref=15454468",
    tags: ["ralph", "lauren", "hiver", "clothes", "half", "zip", "semi", "1.1", "sweatshirt"],
    category: "Sweats"
  },
  {
    id: "goyard-apple-stone-island-phone-case",
    title: "Goyard/Apple/Stone Island Phone Case",
    price: "2.60€",
    weight: "33g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/10ef6d9be2c0-471d-af2f-de04932b765e.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/10ef6d9be2c0-471d-af2f-de04932b765e.jpg",
    url: "https://cnfans.com/product?platform=WEIDIAN&id=7545399533&ref=15454468",
    tags: ["goyard", "apple", "stone", "island", "phone", "case", "téléphone", "coque", "protéction"],
    category: "Accessoires"
  },
  {
    id: "ralph-lauren-zip",
    title: "Ralph Lauren Zip",
    price: "12.14€",
    weight: "601.54g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/aa49e4e87daf-4e36-8760-8e21a695db80.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/aa49e4e87daf-4e36-8760-8e21a695db80.jpg",
    url: "https://cnfans.com/product/?platform=WEIDIAN&id=7294727143&ref=15454468",
    tags: ["ralph", "lauren", "gilets", "zip", "clothes"],
    category: "Sweats"
  },
  {
    id: "other-ralph-lauren-zip",
    title: "Other Ralph Lauren Zip",
    price: "14.32€",
    weight: "778g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/4576185ed1e8-46aa-a66e-1a761afaee03.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/4576185ed1e8-46aa-a66e-1a761afaee03.jpg",
    url: "https://cnfans.com/product/?platform=TAOBAO&id=705994682465&ref=15454468",
    tags: ["ralph", "lauren", "gilets", "zip", "clothes", "winter", "hiver"],
    category: "Sweats"
  },
  {
    id: "nike-running-challenger",
    title: "Nike Running Challenger",
    price: "24.99€",
    weight: "233.67g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/aa2f32f03fe6-4bb8-8a87-62c3b92b1807.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/aa2f32f03fe6-4bb8-8a87-62c3b92b1807.jpg",
    url: "https://cnfans.com/product?platform=TAOBAO&id=726299037292&ref=15454468",
    tags: ["nike", "challenger", "reflective", "running", "clothes", "jogging", "survet"],
    category: "Bas"
  },
  {
    id: "sweat-shirt-nike-tech-fleece",
    title: "Sweat Shirt Nike Tech Fleece",
    price: "9.56€",
    weight: "460.67g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/cee8fa475e11-4853-a8be-4bb8617bdb82.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/cee8fa475e11-4853-a8be-4bb8617bdb82.jpg",
    url: "https://cnfans.com/product?platform=ALI_1688&id=768040745390&ref=15454468",
    tags: ["nike", "sweat", "black", "clothes", "tech", "sweatshirt", "gris", "fleece"],
    category: "Sweats"
  },
  {
    id: "nike-tech-hood-set",
    title: "Nike Tech Hood Set",
    price: "23.26€",
    weight: "554.33g",
    image: "https://img.alicdn.com/img/ibank/O1CN01GDMtTJ1LNUmz2xZ5N_!!2219070111287-0-cib.jpg",
    thumb: "https://img.alicdn.com/img/ibank/O1CN01GDMtTJ1LNUmz2xZ5N_!!2219070111287-0-cib.jpg",
    url: "https://cnfans.com/product/?platform=ALI_1688&id=919648688898&ref=15454468",
    tags: ["nike", "sweat", "black", "clothes", "tech", "sweatshirt", "gris", "hood", "set", "jogging"],
    category: "Sweats"
  },
  {
    id: "cap-gertrude",
    title: "Casquette Gertrude (no sticker)",
    price: "12.18€",
    weight: "91g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/f908a915c13d-43b7-8ab3-53e63dbba07c.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/f908a915c13d-43b7-8ab3-53e63dbba07c.jpg",
    url: "https://cnfans.com/product/?platform=WEIDIAN&id=7551348437&ref=15454468",
    tags: ["cap", "gertrude", "casquette", "clothes", "accessoire", "summer", "été"],
    category: "Accessoires"
  },
  {
    id: "cp-company-cotton-google-zip",
    title: "C.P. Company Cotton Google Zip (budget)",
    price: "11.03€",
    weight: "830g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/0ed83819de16-4989-89d4-24d6efa30f69.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/0ed83819de16-4989-89d4-24d6efa30f69.jpg",
    url: "https://cnfans.com/product/?platform=ali_1688&id=893241498069&ref=15454468",
    tags: ["cp", "company", "cotton", "google", "zip", "budget", "hiver", "gilets"],
    category: "Sweats"
  },
  {
    id: "nike-running-future-fast",
    title: "Nike Running Future Fast (zabuza)",
    price: "17.68€",
    weight: "203g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/faac1c73f75f-413b-8009-3c15fb8c4490.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/faac1c73f75f-413b-8009-3c15fb8c4490.jpg",
    url: "https://cnfans.com/product/?platform=ALI_1688&id=985354217959&ref=15454468",
    tags: ["nike", "running", "future", "fast", "zabuza", "survet"],
    category: "Bas"
  },
  {
    id: "nike-running-wildrun",
    title: "Nike Running Wildrun (auth)",
    price: "33.01€",
    weight: "252g",
    image: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/ffbd01410bb7-4b97-ac3f-99e98644dbba.jpg",
    thumb: "https://img1.cnfans.com/1901490763821309954/inbound-water-mark/ffbd01410bb7-4b97-ac3f-99e98644dbba.jpg",
    url: "https://cnfans.com/product/?platform=TAOBAO&id=986150068366&ref=15454468",
    tags: ["nike", "running", "wildrun", "auth", "authentique", "survet"],
    category: "Bas"
  },
  {
    id: "nike-running-therma-fit-jacket",
    title: "Nike Running Therma Fit Jacket (budget)",
    price: "12.24€",
    weight: "?g",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01rUaGox2MtOCZDQF9B_!!2220777549885-0-cib.jpg",
    thumb: "https://cbu01.alicdn.com/img/ibank/O1CN01rUaGox2MtOCZDQF9B_!!2220777549885-0-cib.jpg",
    url: "https://www.lovegobuy.com/product?id=979970349907&shop_type=ali_1688&invite_code=4UKMZO",
    tags: ["nike", "running", "therma", "fit", "jacket", "budget"],
    category: "Vestes"
  },
  {
    id: "nike-trail-running-2",
    title: "Nike Trail Running",
    price: "6.58€",
    weight: "233g",
    image: "https://img.heijiangjun.com/20251123/34670a8eaa69529a2cae629ac9dcbda5.jpg",
    thumb: "https://img.heijiangjun.com/20251123/34670a8eaa69529a2cae629ac9dcbda5.jpg",
    url: "https://www.lovegobuy.com/product?id=982199736661&shop_type=ali_1688&invite_code=4UKMZO",
    tags: ["nike", "running", "trail", "hiver", "run", "survet"],
    category: "Bas"
  },
  {
    id: "running-under-armour-hybrid",
    title: "Running Under Armour Hybrid (budget)",
    price: "17.78€",
    weight: "298.5g",
    image: "https://cbu01.alicdn.com/img/ibank/O1CN01w0JkUS2Ida536mztj_!!2220862579309-0-cib.jpg?__r__=1762949235525",
    thumb: "https://cbu01.alicdn.com/img/ibank/O1CN01w0JkUS2Ida536mztj_!!2220862579309-0-cib.jpg?__r__=1762949235525",
    url: "https://www.lovegobuy.com/product?id=993006657403&shop_type=ali_1688&invite_code=4UKMZO",
    tags: ["under", "running", "armour", "hiver", "hybrid", "survet", "budget"],
    category: "Bas"
  },
  {
    id: "running-nike-future-fast",
    title: "Nike Running Future Fast (zabuza)",
    price: "17.78€",
    weight: "?g",
    image: "https://img.heijiangjun.com/20251119/165f6d169115deaf25ca74fa67dbceac.jpg",
    thumb: "https://img.heijiangjun.com/20251119/165f6d169115deaf25ca74fa67dbceac.jpg",
    url: "https://www.lovegobuy.com/product?id=984670446031&shop_type=ali_1688&invite_code=4UKMZO",
    tags: ["nike", "running", "future", "hiver", "fast", "zabuza"],
    category: "Vestes"
  },
];

// Get all unique categories
export const categories = [...new Set(products.map(p => p.category))].sort();

// Get all unique brands
export const brands = [...new Set(products.flatMap(p => {
  const tagStr = p.tags.join(" ").toLowerCase();
  const brandList: string[] = [];
  if (tagStr.includes("nike") || tagStr.includes("jordan")) brandList.push("Nike");
  if (tagStr.includes("dior")) brandList.push("Dior");
  if (tagStr.includes("asics")) brandList.push("Asics");
  if (tagStr.includes("stone") && tagStr.includes("island")) brandList.push("Stone Island");
  if (tagStr.includes("under") && tagStr.includes("armour")) brandList.push("Under Armour");
  if (tagStr.includes("cp") && tagStr.includes("company")) brandList.push("C.P. Company");
  if (tagStr.includes("stussy")) brandList.push("Stüssy");
  if (tagStr.includes("moncler")) brandList.push("Moncler");
  if (tagStr.includes("ralph") && tagStr.includes("lauren")) brandList.push("Ralph Lauren");
  if (tagStr.includes("lacoste")) brandList.push("Lacoste");
  if (tagStr.includes("kenzo")) brandList.push("Kenzo");
  if (tagStr.includes("canada") && tagStr.includes("goose")) brandList.push("Canada Goose");
  if (tagStr.includes("corteiz")) brandList.push("Corteiz");
  if (tagStr.includes("syna")) brandList.push("Syna World");
  if (tagStr.includes("goyard")) brandList.push("Goyard");
  if (tagStr.includes("apple")) brandList.push("Apple");
  return brandList;
}))].sort();
