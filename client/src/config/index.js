export const registerFormControls = [
  {
    name: "userName",
    label: "User Name",
    placeholder: "Enter your user name",
    componentType: "input",
    type: "text",
  },
  {
    name: "email",
    label: "Email",
    placeholder: "Enter your email",
    componentType: "input",
    type: "email",
  },
  {
    name: "password",
    label: "Password",
    placeholder: "Enter your password",
    componentType: "input",
    type: "password",
  },
];

export const loginFormControls = [
  {
    name: "email",
    label: "Email",
    placeholder: "Enter your email",
    componentType: "input",
    type: "email",
  },
  {
    name: "password",
    label: "Password",
    placeholder: "Enter your password",
    componentType: "input",
    type: "password",
  },
];

export const addProductFormElements = [
  {
    label: "Title",
    name: "title",
    componentType: "input",
    type: "text",
    placeholder: "Enter product title",
  },
  {
    label: "Description",
    name: "description",
    componentType: "textarea",
    placeholder: "Enter product description",
  },
  {
    label: "Category",
    name: "category",
    componentType: "select",
    options: [
      { id: "cargo", label: "Cargo & Utility" },
      { id: "shirts", label: "Shirts & Polos" },
      { id: "knitwear", label: "Knitwear" },
      { id: "denim", label: "Jeans & Denim" },
      { id: "footwear", label: "Footwear" },
    ],
  },
  {
    label: "Brand",
    name: "brand",
    componentType: "select",
    options: [
      { id: "modish", label: "Modish Wear" },
      { id: "baccabucci", label: "Bacca Bucci" },
      { id: "denimclub", label: "Denim Club" },
      { id: "imported", label: "Imported Premium" },
      { id: "zara", label: "Zara" },
      { id: "hm", label: "H&M" },
    ],
  },
  {
    label: "Price",
    name: "price",
    componentType: "input",
    type: "number",
    placeholder: "Enter product price",
  },
  {
    label: "Sale Price",
    name: "salePrice",
    componentType: "input",
    type: "number",
    placeholder: "Enter sale price (optional)",
  },
  {
    label: "Total Stock",
    name: "totalStock",
    componentType: "input",
    type: "number",
    placeholder: "Enter total stock",
  },
  {
    label: "Colors",
    name: "colors",
    componentType: "input",
    type: "text",
    placeholder: "Enter colors (comma separated)",
  },
  {
    label: "Sizes",
    name: "sizes",
    componentType: "input",
    type: "text",
    placeholder: "Enter sizes (comma separated)",
  },
];

export const shoppingViewHeaderMenuItems = [
  {
    id: "home",
    label: "Home",
    path: "/",
  },
  {
    id: "products",
    label: "All Products",
    path: "/listing",
  },
  {
    id: "cargo",
    label: "Cargo",
    path: "/listing",
  },
  {
    id: "shirts",
    label: "Shirts",
    path: "/listing",
  },
  {
    id: "knitwear",
    label: "Knitwear",
    path: "/listing",
  },
  {
    id: "footwear",
    label: "Footwear",
    path: "/listing",
  },
];

export const categoryOptionsMap = {
  cargo: "Cargo & Utility",
  shirts: "Shirts & Polos",
  knitwear: "Knitwear",
  denim: "Jeans & Denim",
  footwear: "Footwear",
};

export const brandOptionsMap = {
  modish: "Modish Wear",
  baccabucci: "Bacca Bucci",
  denimclub: "Denim Club",
  imported: "Imported Premium",
  zara: "Zara",
  hm: "H&M",
};

export const filterOptions = {
  category: [
    { id: "cargo", label: "Cargo & Utility" },
    { id: "shirts", label: "Shirts & Polos" },
    { id: "knitwear", label: "Knitwear" },
    { id: "denim", label: "Jeans & Denim" },
    { id: "footwear", label: "Footwear" },
  ],
  brand: [
    { id: "modish", label: "Modish Wear" },
    { id: "baccabucci", label: "Bacca Bucci" },
    { id: "denimclub", label: "Denim Club" },
    { id: "imported", label: "Imported Premium" },
    { id: "zara", label: "Zara" },
    { id: "hm", label: "H&M" },
  ],
};

export const sortOptions = [
  { id: "price-lowtohigh", label: "Price: Low to High" },
  { id: "price-hightolow", label: "Price: High to Low" },
  { id: "title-atoz", label: "Title: A to Z" },
  { id: "title-ztoa", label: "Title: Z to A" },
];

export const addressFormControls = [
  {
    label: "Address",
    name: "address",
    componentType: "input",
    type: "text",
    placeholder: "Enter your address",
  },
  {
    label: "City",
    name: "city",
    componentType: "input",
    type: "text",
    placeholder: "Enter your city",
  },
  {
    label: "Pincode",
    name: "pincode",
    componentType: "input",
    type: "text",
    placeholder: "Enter your pincode",
  },
  {
    label: "Phone",
    name: "phone",
    componentType: "input",
    type: "text",
    placeholder: "Enter your phone number",
  },
  {
    label: "Notes",
    name: "notes",
    componentType: "textarea",
    placeholder: "Enter any additional notes",
  },
];

export const categoriesWithIcon = [
  { id: "cargo", label: "Cargo", image: "/categories/cargo.webp" },
  { id: "shirts", label: "Shirts", image: "/categories/shirts.webp" },
  { id: "knitwear", label: "Knitwear", image: "/categories/knitwear.webp" },
  { id: "footwear", label: "Footwear", image: "/categories/footwear.webp" },
  { id: "denim", label: "Denim", image: "/categories/denim.webp" },
];

export const brandsWithIcon = [
  { id: "modish", label: "Modish Wear", image: "/brands/modish.svg", color: "bg-white" },
  { id: "baccabucci", label: "Bacca Bucci", image: "/brands/baccabucci.svg", color: "bg-white" },
  { id: "denimclub", label: "Denim Club", image: "/brands/denimclub.svg", color: "bg-white" },
  { id: "imported", label: "Imported Premium", image: "/brands/imported.svg", color: "bg-white" },
  { id: "zara", label: "Zara", image: "/brands/zara.svg", color: "bg-white" },
  { id: "hm", label: "H&M", image: "/brands/hm.svg", color: "bg-white" },
];

export const offersData = [
  {
    id: 1,
    title: "Summer Collection 2024",
    description: "Get up to 50% off on all summer essentials.",
    image: "/offers/summer.webp",
  },
  {
    id: 2,
    title: "Premium Footwear",
    description: "Step into style with our latest footwear range.",
    image: "/offers/footwear.webp",
  },
];
