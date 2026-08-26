'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Eye,
  Grid2X2,
  Heart,
  Home,
  LayoutList,
  Lock,
  Mail,
  MapPin,
  Menu,
  Minus,
  PackageCheck,
  Phone,
  Plus,
  RotateCcw,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  Trash2,
  Truck,
  User,
  X,
} from 'lucide-react';

type Page =
  | 'home' | 'shop' | 'collections' | 'categories' | 'category' | 'search' | 'product'
  | 'wishlist' | 'cart' | 'checkout' | 'confirmation' | 'track'
  | 'login' | 'register' | 'forgot' | 'reset'
  | 'account' | 'profile' | 'orders' | 'orderDetail' | 'addresses' | 'payments' | 'notifications'
  | 'contact' | 'about' | 'faq' | 'shipping' | 'privacy' | 'terms' | 'notFound';

type Product = {
  id: number;
  name: string;
  category: string;
  collection: string;
  brand: string;
  price: number;
  compareAt?: number;
  rating: number;
  reviews: number;
  colors: string[];
  sizes: string[];
  stock: number;
  images: string[];
  description: string;
  specs: string[];
  tags: string[];
};

type CartItem = {
  product: Product;
  color: string;
  size: string;
  qty: number;
  saved?: boolean;
};

type RouteState = {
  page: Page;
  productId?: number;
  category?: string;
  orderId?: string;
};

const photos = {
  coat: [
    'https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=85',
  ],
  blazer: [
    'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1200&q=85',
  ],
  knit: [
    'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=1200&q=85',
  ],
  dress: [
    'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=1200&q=85',
  ],
  bag: [
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=85',
  ],
  shoe: [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1200&q=85',
  ],
  glasses: [
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1563903530908-afdd155d057a?auto=format&fit=crop&w=1200&q=85',
  ],
  watch: [
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1548171915-e79a380a2a4b?auto=format&fit=crop&w=1200&q=85',
  ],
  trench: [
    'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1506629905607-d9f297d1f5f8?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1200&q=85',
  ],
  trouser: [
    'https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=85',
  ],
  shirt: [
    'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1200&q=85',
  ],
  scarf: [
    'https://images.unsplash.com/photo-1601762603339-fd61e28b698a?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1512163143273-bde0e3cc7407?auto=format&fit=crop&w=1200&q=85',
  ],
  perfume: [
    'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=1200&q=85',
  ],
  belt: [
    'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=85',
  ],
};

const products: Product[] = [
  { id: 1, name: 'Italian Double-Face Wool Coat', category: 'Outerwear', collection: 'Winter Atelier', brand: 'Maison', price: 428, compareAt: 520, rating: 4.9, reviews: 186, colors: ['Camel', 'Black', 'Oat'], sizes: ['XS', 'S', 'M', 'L', 'XL'], stock: 14, images: photos.coat, description: 'A tailored double-face wool coat with a clean shoulder, deep welt pockets, and a satin interior finish.', specs: ['90% wool, 10% cashmere', 'Satin lining', 'Horn buttons', 'Made in Portugal'], tags: ['new', 'premium'] },
  { id: 2, name: 'Relaxed Sculpted Blazer', category: 'Tailoring', collection: 'City Uniform', brand: 'Atelier No.8', price: 298, rating: 4.7, reviews: 91, colors: ['Charcoal', 'Ivory'], sizes: ['XS', 'S', 'M', 'L'], stock: 22, images: photos.blazer, description: 'Soft-structure tailoring with a refined lapel, hidden interior pocket, and wrinkle-resistant wool blend.', specs: ['Wool blend', 'Relaxed fit', 'Interior pocket', 'Dry clean'], tags: ['workwear'] },
  { id: 3, name: 'Pure Cashmere Crew', category: 'Knitwear', collection: 'Soft Minimal', brand: 'Northline', price: 218, rating: 4.8, reviews: 244, colors: ['Graphite', 'Mist', 'Cream'], sizes: ['XS', 'S', 'M', 'L', 'XL'], stock: 31, images: photos.knit, description: 'Lightweight Grade-A cashmere with a compact rib collar and a polished everyday silhouette.', specs: ['100% cashmere', '12 gauge knit', 'Rib trim', 'Hand wash cold'], tags: ['best seller'] },
  { id: 4, name: 'Column Silk Dress', category: 'Dresses', collection: 'Evening Edit', brand: 'Maison', price: 340, compareAt: 410, rating: 4.9, reviews: 72, colors: ['Black', 'Champagne'], sizes: ['XS', 'S', 'M', 'L'], stock: 9, images: photos.dress, description: 'Bias-cut silk dress with a fluid drape, narrow straps, and a clean ankle-length profile.', specs: ['100% silk', 'Bias cut', 'Invisible zip', 'Made in Italy'], tags: ['limited'] },
  { id: 5, name: 'Full-Grain Leather Weekender', category: 'Bags', collection: 'Travel System', brand: 'Valen Studio', price: 368, rating: 4.8, reviews: 128, colors: ['Cognac', 'Black'], sizes: ['One Size'], stock: 18, images: photos.bag, description: 'Structured travel bag with brass hardware, shoe compartment, and a padded laptop sleeve.', specs: ['Full-grain leather', 'Cotton lining', 'Laptop sleeve', 'Cabin approved'], tags: ['travel'] },
  { id: 6, name: 'Minimal Leather Runner', category: 'Footwear', collection: 'Daily Objects', brand: 'Northline', price: 178, rating: 4.6, reviews: 309, colors: ['Ivory', 'Black', 'Stone'], sizes: ['38', '39', '40', '41', '42', '43'], stock: 42, images: photos.shoe, description: 'Low-profile sneaker with premium leather, tonal sole, and cushioned footbed for daily wear.', specs: ['Leather upper', 'Rubber outsole', 'Removable insole', 'Made in Spain'], tags: ['best seller'] },
  { id: 7, name: 'Acetate Studio Sunglasses', category: 'Accessories', collection: 'Daily Objects', brand: 'Atelier No.8', price: 138, rating: 4.7, reviews: 83, colors: ['Tortoise', 'Black'], sizes: ['One Size'], stock: 36, images: photos.glasses, description: 'Hand-polished acetate sunglasses with polarized lenses and a balanced angular frame.', specs: ['Polarized lenses', 'UV400 protection', 'Acetate frame', 'Hard case included'], tags: ['gift'] },
  { id: 8, name: 'Ceramic Chronograph Watch', category: 'Accessories', collection: 'Daily Objects', brand: 'Valen Studio', price: 520, rating: 4.9, reviews: 64, colors: ['Black', 'Steel'], sizes: ['One Size'], stock: 7, images: photos.watch, description: 'A refined ceramic chronograph with sapphire crystal, brushed indices, and a low-profile bracelet.', specs: ['Sapphire crystal', 'Ceramic case', 'Water resistant', 'Two-year warranty'], tags: ['premium'] },
  { id: 9, name: 'Water-Repellent Heritage Trench', category: 'Outerwear', collection: 'City Uniform', brand: 'Atelier No.8', price: 390, rating: 4.8, reviews: 117, colors: ['Khaki', 'Navy', 'Black'], sizes: ['XS', 'S', 'M', 'L', 'XL'], stock: 16, images: photos.trench, description: 'A modern trench with storm flap, removable belt, and matte water-repellent cotton finish.', specs: ['Cotton gabardine', 'Water-repellent finish', 'Removable belt', 'Portuguese buttons'], tags: ['editorial'] },
  { id: 10, name: 'Fluid Wide-Leg Trouser', category: 'Tailoring', collection: 'City Uniform', brand: 'Maison', price: 188, compareAt: 240, rating: 4.7, reviews: 148, colors: ['Black', 'Taupe', 'Ivory'], sizes: ['XS', 'S', 'M', 'L', 'XL'], stock: 28, images: photos.trouser, description: 'Wide-leg tailored trouser with a soft drape, clean waistband, and precise front crease.', specs: ['Tencel wool blend', 'Wide-leg fit', 'Hook closure', 'Dry clean'], tags: ['tailored'] },
  { id: 11, name: 'Crisp Organic Poplin Shirt', category: 'Shirting', collection: 'Soft Minimal', brand: 'Northline', price: 128, rating: 4.6, reviews: 221, colors: ['White', 'Sky', 'Black'], sizes: ['XS', 'S', 'M', 'L', 'XL'], stock: 44, images: photos.shirt, description: 'Clean poplin shirt with a structured collar, concealed placket, and softly curved hem.', specs: ['Organic cotton', 'Concealed placket', 'Relaxed fit', 'Machine wash'], tags: ['essential'] },
  { id: 12, name: 'Printed Silk Scarf', category: 'Accessories', collection: 'Evening Edit', brand: 'Valen Studio', price: 96, rating: 4.8, reviews: 75, colors: ['Sienna', 'Navy', 'Cream'], sizes: ['One Size'], stock: 33, images: photos.scarf, description: 'Hand-rolled silk scarf with a painterly print designed for neck, hair, or bag styling.', specs: ['100% silk twill', 'Hand-rolled edges', '70cm square', 'Made in Italy'], tags: ['gift'] },
  { id: 13, name: 'Noir Eau de Parfum', category: 'Beauty', collection: 'Daily Objects', brand: 'Maison', price: 154, rating: 4.9, reviews: 312, colors: ['Amber'], sizes: ['50ml', '100ml'], stock: 25, images: photos.perfume, description: 'Warm amber fragrance layered with cedar, black tea, iris, and a soft musky finish.', specs: ['Eau de parfum', 'Amber cedar profile', 'Refillable glass bottle', 'Made in France'], tags: ['signature'] },
  { id: 14, name: 'Polished Leather Belt', category: 'Accessories', collection: 'Daily Objects', brand: 'Atelier No.8', price: 118, rating: 4.7, reviews: 59, colors: ['Black', 'Cognac'], sizes: ['S', 'M', 'L'], stock: 19, images: photos.belt, description: 'Italian leather belt with a sculpted buckle, hand-painted edge, and smooth polished grain.', specs: ['Italian calf leather', 'Brushed buckle', 'Hand-painted edge', 'Dust bag included'], tags: ['finishing touch'] },
  { id: 15, name: 'Longline Merino Cardigan', category: 'Knitwear', collection: 'Winter Atelier', brand: 'Northline', price: 248, rating: 4.8, reviews: 134, colors: ['Oat', 'Charcoal', 'Espresso'], sizes: ['XS', 'S', 'M', 'L', 'XL'], stock: 21, images: photos.knit, description: 'Longline merino cardigan with a dense handfeel, deep patch pockets, and tonal buttons.', specs: ['Extra-fine merino', 'Patch pockets', 'Tonal buttons', 'Hand wash cold'], tags: ['layering'] },
  { id: 16, name: 'Compact Shoulder Bag', category: 'Bags', collection: 'Evening Edit', brand: 'Valen Studio', price: 286, compareAt: 340, rating: 4.9, reviews: 96, colors: ['Black', 'Burgundy', 'Ivory'], sizes: ['One Size'], stock: 12, images: photos.bag, description: 'Compact shoulder bag with a curved profile, magnetic flap, and adjustable polished chain.', specs: ['Calf leather', 'Magnetic closure', 'Adjustable strap', 'Microfiber lining'], tags: ['limited'] },
  { id: 17, name: 'Silk Twill Utility Dress', category: 'Dresses', collection: 'Evening Edit', brand: 'Atelier No.8', price: 315, rating: 4.7, reviews: 88, colors: ['Olive', 'Black'], sizes: ['XS', 'S', 'M', 'L'], stock: 11, images: photos.dress, description: 'Utility-inspired silk dress with a defined waist, fluid skirt, and discreet side pockets.', specs: ['Silk twill', 'Side pockets', 'Adjustable waist', 'Dry clean'], tags: ['new'] },
  { id: 18, name: 'Suede Court Sneaker', category: 'Footwear', collection: 'Soft Minimal', brand: 'Maison', price: 198, rating: 4.8, reviews: 177, colors: ['Sand', 'Navy', 'White'], sizes: ['38', '39', '40', '41', '42', '43'], stock: 27, images: photos.shoe, description: 'Soft suede court sneaker with leather lining, tonal sole, and quietly elevated proportions.', specs: ['Suede upper', 'Leather lining', 'Rubber cupsole', 'Made in Spain'], tags: ['new color'] },
];

const policies = {
  privacy: ['We collect only the information needed to process orders and improve customer experience.', 'Customer data is never sold. Marketing preferences can be changed from account settings.', 'Payment details are tokenized by the payment provider in a production implementation.'],
  terms: ['Products, pricing, promotions, and availability may change before checkout confirmation.', 'This frontend prototype demonstrates commerce workflows and is ready for production API integration.', 'Returns, warranties, and fulfillment are governed by the store policy shown at purchase.'],
  shipping: ['Free express shipping above $300.', 'Returns are accepted within 30 days when products are unused and in original packaging.', 'International duties are calculated at checkout in a production integration.'],
};

const orders = [
  { id: 'MM-2048', date: 'July 10, 2026', total: 646, status: 'Delivered', items: ['Pure Cashmere Crew', 'Minimal Leather Runner'] },
  { id: 'MM-2012', date: 'June 28, 2026', total: 428, status: 'In transit', items: ['Italian Double-Face Wool Coat'] },
];

export default function Page() {
  const [route, setRoute] = useState<RouteState>({ page: 'home' });
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [brand, setBrand] = useState('All');
  const [color, setColor] = useState('All');
  const [size, setSize] = useState('All');
  const [rating, setRating] = useState(0);
  const [availability, setAvailability] = useState('All');
  const [sort, setSort] = useState('Featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [maxPrice, setMaxPrice] = useState(650);
  const [pageNo, setPageNo] = useState(1);
  const [wishlist, setWishlist] = useState<number[]>([3]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [saved, setSaved] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [gallery, setGallery] = useState(0);
  const [detailColor, setDetailColor] = useState('Camel');
  const [detailSize, setDetailSize] = useState('M');
  const [detailQty, setDetailQty] = useState(1);
  const [zoom, setZoom] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [trackId, setTrackId] = useState('MM-2012');

  const navigate = (next: RouteState) => {
    setRoute(next);
    setMobileMenu(false);
    setFilterOpen(false);
    if (next.page === 'product') {
      const product = products.find((item) => item.id === next.productId) || products[0];
      setDetailColor(product.colors[0]);
      setDetailSize(product.sizes[0]);
      setDetailQty(1);
      setGallery(0);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 2200);
  };

  const filtered = useMemo(() => {
    let next = products.filter((product) => {
      const haystack = `${product.name} ${product.category} ${product.collection} ${product.brand} ${product.colors.join(' ')}`.toLowerCase();
      return haystack.includes(query.toLowerCase())
        && (category === 'All' || product.category === category)
        && (brand === 'All' || product.brand === brand)
        && (color === 'All' || product.colors.includes(color))
        && (size === 'All' || product.sizes.includes(size))
        && product.price <= maxPrice
        && product.rating >= rating
        && (availability === 'All' || (availability === 'In Stock' ? product.stock > 0 : product.stock <= 10));
    });
    if (route.page === 'category' && route.category) next = next.filter((item) => item.category === route.category);
    if (sort === 'Price Low') next = [...next].sort((a, b) => a.price - b.price);
    if (sort === 'Price High') next = [...next].sort((a, b) => b.price - a.price);
    if (sort === 'Rating') next = [...next].sort((a, b) => b.rating - a.rating);
    return next;
  }, [query, category, brand, color, size, maxPrice, rating, availability, sort, route]);

  const paginated = filtered.slice((pageNo - 1) * 6, pageNo * 6);
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const discount = couponApplied ? Math.round(subtotal * 0.12) : 0;
  const shipping = subtotal > 300 || subtotal === 0 ? 0 : 18;
  const taxes = Math.round((subtotal - discount) * 0.08);
  const total = subtotal - discount + shipping + taxes;
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const currentProduct = products.find((item) => item.id === route.productId) || products[0];

  useEffect(() => {
    setPageNo(1);
  }, [query, category, brand, color, size, rating, availability, sort, maxPrice, route.category]);

  const addToCart = (product: Product, chosenColor = product.colors[0], chosenSize = product.sizes[0], qty = 1, open = true) => {
    setCart((items) => {
      const existing = items.find((item) => item.product.id === product.id && item.color === chosenColor && item.size === chosenSize);
      if (existing) {
        return items.map((item) => item.product.id === product.id && item.color === chosenColor && item.size === chosenSize ? { ...item, qty: item.qty + qty } : item);
      }
      return [...items, { product, color: chosenColor, size: chosenSize, qty }];
    });
    if (open) setCartOpen(true);
    notify(`${product.name} added to cart`);
  };

  const updateQty = (productId: number, chosenColor: string, chosenSize: string, delta: 1 | -1) => {
    setCart((items) => items.map((item) => item.product.id === productId && item.color === chosenColor && item.size === chosenSize ? { ...item, qty: item.qty + delta } : item).filter((item) => item.qty > 0));
  };

  const removeCart = (item: CartItem) => {
    setCart((items) => items.filter((next) => !(next.product.id === item.product.id && next.color === item.color && next.size === item.size)));
    notify('Removed from cart');
  };

  const saveForLater = (item: CartItem) => {
    removeCart(item);
    setSaved((items) => [...items, { ...item, saved: true }]);
    notify('Saved for later');
  };

  const toggleWishlist = (id: number) => {
    setWishlist((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id]);
    notify(wishlist.includes(id) ? 'Removed from wishlist' : 'Added to wishlist');
  };

  const applyCoupon = () => {
    setCouponApplied(Boolean(coupon.trim()));
    notify(coupon.trim() ? 'Coupon applied' : 'Enter a coupon code');
  };

  const submitCheckout = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (checkoutStep < 4) {
      setCheckoutStep((step) => step + 1);
      return;
    }
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setCart([]);
      setCheckoutStep(5);
      navigate({ page: 'confirmation', orderId: 'MM-2056' });
    }, 900);
  };

  return (
    <main className="commerce-app">
      <Header route={route} navigate={navigate} query={query} setQuery={setQuery} cartCount={cartCount} setCartOpen={setCartOpen} setMobileMenu={setMobileMenu} />
      <MobileMenu open={mobileMenu} navigate={navigate} close={() => setMobileMenu(false)} />
      <section className="app-body">
        {route.page === 'home' && <HomePage navigate={navigate} addToCart={addToCart} toggleWishlist={toggleWishlist} wishlist={wishlist} />}
        {(route.page === 'shop' || route.page === 'category' || route.page === 'search') && (
          <ShopPage
            route={route}
            navigate={navigate}
            products={paginated}
            count={filtered.length}
            query={query}
            setQuery={setQuery}
            category={category}
            setCategory={setCategory}
            brand={brand}
            setBrand={setBrand}
            color={color}
            setColor={setColor}
            size={size}
            setSize={setSize}
            rating={rating}
            setRating={setRating}
            availability={availability}
            setAvailability={setAvailability}
            sort={sort}
            setSort={setSort}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            viewMode={viewMode}
            setViewMode={setViewMode}
            pageNo={pageNo}
            setPageNo={setPageNo}
            filterOpen={filterOpen}
            setFilterOpen={setFilterOpen}
            addToCart={addToCart}
            toggleWishlist={toggleWishlist}
            wishlist={wishlist}
          />
        )}
        {route.page === 'collections' && <CollectionsPage navigate={navigate} />}
        {route.page === 'categories' && <CategoriesPage navigate={navigate} />}
        {route.page === 'product' && (
          <ProductPage product={currentProduct} navigate={navigate} gallery={gallery} setGallery={setGallery} zoom={zoom} setZoom={setZoom} color={detailColor} setColor={setDetailColor} size={detailSize} setSize={setDetailSize} qty={detailQty} setQty={setDetailQty} addToCart={addToCart} toggleWishlist={toggleWishlist} wishlist={wishlist} />
        )}
        {route.page === 'wishlist' && <WishlistPage navigate={navigate} wishlist={wishlist} toggleWishlist={toggleWishlist} addToCart={addToCart} />}
        {route.page === 'cart' && <CartPage navigate={navigate} cart={cart} saved={saved} updateQty={updateQty} removeCart={removeCart} saveForLater={saveForLater} addToCart={addToCart} coupon={coupon} setCoupon={setCoupon} applyCoupon={applyCoupon} subtotal={subtotal} discount={discount} shipping={shipping} taxes={taxes} total={total} />}
        {route.page === 'checkout' && <CheckoutPage step={checkoutStep} setStep={setCheckoutStep} submit={submitCheckout} cart={cart} subtotal={subtotal} discount={discount} shipping={shipping} taxes={taxes} total={total} loading={loading} navigate={navigate} />}
        {route.page === 'confirmation' && <ConfirmationPage navigate={navigate} orderId={route.orderId || 'MM-2056'} />}
        {route.page === 'track' && <TrackOrderPage trackId={trackId} setTrackId={setTrackId} />}
        {['login', 'register', 'forgot', 'reset'].includes(route.page) && <AuthPage page={route.page} navigate={navigate} notify={notify} />}
        {['account', 'profile', 'orders', 'orderDetail', 'addresses', 'payments', 'notifications'].includes(route.page) && <AccountPage page={route.page} navigate={navigate} orders={orders} notify={notify} />}
        {['contact', 'about', 'faq', 'shipping', 'privacy', 'terms', 'notFound'].includes(route.page) && <ContentPage page={route.page} navigate={navigate} />}
      </section>
      <CartDrawer open={cartOpen} close={() => setCartOpen(false)} navigate={navigate} cart={cart} updateQty={updateQty} removeCart={removeCart} saveForLater={saveForLater} subtotal={subtotal} discount={discount} shipping={shipping} taxes={taxes} total={total} />
      <div className={`toast ${toast ? 'show' : ''}`}><Check size={17} />{toast}</div>
    </main>
  );
}

function Header({ route, navigate, query, setQuery, cartCount, setCartOpen, setMobileMenu }: { route: RouteState; navigate: (route: RouteState) => void; query: string; setQuery: (value: string) => void; cartCount: number; setCartOpen: (open: boolean) => void; setMobileMenu: (open: boolean) => void }) {
  const nav = [
    ['Home', 'home'], ['Shop', 'shop'], ['Collections', 'collections'], ['Categories', 'categories'], ['Track Order', 'track'],
  ] as const;
  return (
    <header className="site-header">
      <button className="mobile-icon" onClick={() => setMobileMenu(true)} aria-label="Open menu"><Menu size={20} /></button>
      <button className="logo" onClick={() => navigate({ page: 'home' })}><span>MV</span><strong>Maison Vogue</strong></button>
      <nav className="desktop-nav">
        {nav.map(([label, page]) => <button key={page} className={route.page === page ? 'active' : ''} onClick={() => navigate({ page })}>{label}</button>)}
      </nav>
      <form className="top-search" onSubmit={(event) => { event.preventDefault(); navigate({ page: 'search' }); }}>
        <Search size={17} />
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search premium fashion" />
      </form>
      <button className="icon-action" onClick={() => navigate({ page: 'wishlist' })} aria-label="Wishlist"><Heart size={19} /></button>
      <button className="icon-action" onClick={() => navigate({ page: 'account' })} aria-label="Account"><User size={19} /></button>
      <button className="cart-action" onClick={() => setCartOpen(true)}><ShoppingBag size={19} /><span>{cartCount}</span></button>
    </header>
  );
}

function MobileMenu({ open, navigate, close }: { open: boolean; navigate: (route: RouteState) => void; close: () => void }) {
  const pages: [string, Page][] = [['Home', 'home'], ['Shop', 'shop'], ['Collections', 'collections'], ['Categories', 'categories'], ['Wishlist', 'wishlist'], ['Cart', 'cart'], ['Checkout', 'checkout'], ['My Account', 'account'], ['Contact', 'contact']];
  return (
    <>
      <button className={`scrim ${open ? 'open' : ''}`} onClick={close} aria-label="Close menu" />
      <aside className={`mobile-panel ${open ? 'open' : ''}`}>
        <header><strong>Menu</strong><button onClick={close}><X size={20} /></button></header>
        {pages.map(([label, page]) => <button key={page} onClick={() => navigate({ page })}>{label}<ChevronRight size={16} /></button>)}
      </aside>
    </>
  );
}

function HomePage({ navigate, addToCart, toggleWishlist, wishlist }: { navigate: (route: RouteState) => void; addToCart: (product: Product) => void; toggleWishlist: (id: number) => void; wishlist: number[] }) {
  return (
    <div className="home-grid page-enter">
      <section className="hero-panel">
        <div>
          <p className="eyebrow"><Sparkles size={15} /> Premium fashion commerce</p>
          <h1>Luxury retail experience with full shopping workflows.</h1>
          <p>Maison Vogue is a complete frontend prototype for a modern fashion store: browsing, filtering, product details, cart, checkout, account, and service pages.</p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => navigate({ page: 'shop' })}>Shop now <ArrowRight size={18} /></button>
            <button className="secondary-btn" onClick={() => navigate({ page: 'collections' })}>View collections</button>
          </div>
        </div>
        <img src={products[0].images[1]} alt="Premium fashion editorial" />
      </section>
      <section className="featured-row">
        {products.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} navigate={navigate} addToCart={addToCart} toggleWishlist={toggleWishlist} wishlist={wishlist} />)}
      </section>
      <ServiceBand navigate={navigate} />
    </div>
  );
}

function ShopPage(props: {
  route: RouteState; navigate: (route: RouteState) => void; products: Product[]; count: number; query: string; setQuery: (v: string) => void; category: string; setCategory: (v: string) => void; brand: string; setBrand: (v: string) => void; color: string; setColor: (v: string) => void; size: string; setSize: (v: string) => void; rating: number; setRating: (v: number) => void; availability: string; setAvailability: (v: string) => void; sort: string; setSort: (v: string) => void; maxPrice: number; setMaxPrice: (v: number) => void; viewMode: 'grid' | 'list'; setViewMode: (v: 'grid' | 'list') => void; pageNo: number; setPageNo: (v: number) => void; filterOpen: boolean; setFilterOpen: (v: boolean) => void; addToCart: (p: Product) => void; toggleWishlist: (id: number) => void; wishlist: number[];
}) {
  const active = [props.category, props.brand, props.color, props.size, props.availability].filter((item) => item !== 'All');
  return (
    <div className="shop-layout page-enter">
      <aside className={`filters ${props.filterOpen ? 'open' : ''}`}>
        <header><strong>Filters</strong><button onClick={() => props.setFilterOpen(false)}><X size={18} /></button></header>
        <FilterSelect label="Categories" value={props.category} setValue={props.setCategory} values={['All', ...unique('category')]} />
        <FilterSelect label="Brands" value={props.brand} setValue={props.setBrand} values={['All', ...unique('brand')]} />
        <FilterSelect label="Colors" value={props.color} setValue={props.setColor} values={['All', ...Array.from(new Set(products.flatMap((p) => p.colors)))]} />
        <FilterSelect label="Sizes" value={props.size} setValue={props.setSize} values={['All', ...Array.from(new Set(products.flatMap((p) => p.sizes)))]} />
        <div className="filter-block"><span>Max price: ${props.maxPrice}</span><input type="range" min="80" max="650" value={props.maxPrice} onChange={(e) => props.setMaxPrice(Number(e.target.value))} /></div>
        <FilterSelect label="Ratings" value={String(props.rating)} setValue={(v) => props.setRating(Number(v))} values={['0', '4.5', '4.7', '4.8', '4.9']} />
        <FilterSelect label="Availability" value={props.availability} setValue={props.setAvailability} values={['All', 'In Stock', 'Low Stock']} />
        <button className="secondary-btn full" onClick={() => { props.setCategory('All'); props.setBrand('All'); props.setColor('All'); props.setSize('All'); props.setAvailability('All'); props.setRating(0); props.setMaxPrice(650); }}>Clear filters</button>
      </aside>
      <section className="shop-main">
        <Breadcrumb items={['Home', props.route.page === 'category' ? props.route.category || 'Category' : props.route.page === 'search' ? 'Search' : 'Shop']} navigate={props.navigate} />
        <div className="shop-toolbar">
          <div><h1>{props.route.page === 'category' ? props.route.category : props.route.page === 'search' ? 'Product Search' : 'Shop'}</h1><p>{props.count} products found</p></div>
          <button className="filter-toggle" onClick={() => props.setFilterOpen(true)}><SlidersHorizontal size={17} /> Filters</button>
          <select value={props.sort} onChange={(e) => props.setSort(e.target.value)}><option>Featured</option><option>Price Low</option><option>Price High</option><option>Rating</option></select>
          <div className="view-toggle"><button className={props.viewMode === 'grid' ? 'active' : ''} onClick={() => props.setViewMode('grid')}><Grid2X2 size={17} /></button><button className={props.viewMode === 'list' ? 'active' : ''} onClick={() => props.setViewMode('list')}><LayoutList size={17} /></button></div>
        </div>
        <div className="active-chips">{active.map((chip) => <button key={chip}>{chip}<X size={13} /></button>)}</div>
        {props.products.length ? <div className={`products ${props.viewMode}`}>{props.products.map((product) => <ProductCard key={product.id} product={product} navigate={props.navigate} addToCart={props.addToCart} toggleWishlist={props.toggleWishlist} wishlist={props.wishlist} list={props.viewMode === 'list'} />)}</div> : <Empty title="No products match" text="Adjust filters or search a different term." action="Clear search" onClick={() => props.setQuery('')} />}
        <div className="pagination"><button disabled={props.pageNo === 1} onClick={() => props.setPageNo(props.pageNo - 1)}><ChevronLeft size={17} /> Previous</button><span>Page {props.pageNo}</span><button disabled={props.count <= props.pageNo * 6} onClick={() => props.setPageNo(props.pageNo + 1)}>Next <ChevronRight size={17} /></button></div>
      </section>
    </div>
  );
}

function ProductPage({ product, navigate, gallery, setGallery, zoom, setZoom, color, setColor, size, setSize, qty, setQty, addToCart, toggleWishlist, wishlist }: { product: Product; navigate: (route: RouteState) => void; gallery: number; setGallery: (n: number) => void; zoom: boolean; setZoom: (v: boolean) => void; color: string; setColor: (v: string) => void; size: string; setSize: (v: string) => void; qty: number; setQty: (n: number) => void; addToCart: (p: Product, c: string, s: string, q: number, open?: boolean) => void; toggleWishlist: (id: number) => void; wishlist: number[] }) {
  return (
    <div className="product-page page-enter">
      <Breadcrumb items={['Home', 'Shop', product.category, product.name]} navigate={navigate} />
      <section className="pdp-grid">
        <div className="gallery">
          <div className={`main-image ${zoom ? 'zoom' : ''}`} onClick={() => setZoom(!zoom)}><img src={product.images[gallery]} alt={product.name} /><span><Eye size={16} /> Click to zoom</span></div>
          <div className="thumbs">{product.images.map((image, index) => <button className={gallery === index ? 'active' : ''} key={image} onClick={() => setGallery(index)}><img src={image} alt={`${product.name} ${index + 1}`} /></button>)}</div>
        </div>
        <aside className="product-info">
          <p className="eyebrow">{product.brand} / {product.collection}</p>
          <h1>{product.name}</h1>
          <div className="rating-line"><Star fill="currentColor" size={17} /> {product.rating} ({product.reviews} reviews)</div>
          <div className="price-line"><strong>${product.price}</strong>{product.compareAt && <span>${product.compareAt}</span>}</div>
          <p>{product.description}</p>
          <Selector label="Color" values={product.colors} value={color} setValue={setColor} />
          <Selector label="Size" values={product.sizes} value={size} setValue={setSize} />
          <div className="quantity"><button onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={15} /></button><span>{qty}</span><button onClick={() => setQty(qty + 1)}><Plus size={15} /></button></div>
          <p className="stock">{product.stock < 10 ? `Only ${product.stock} left` : 'In stock'} / Free returns within 30 days</p>
          <div className="pdp-actions"><button className="primary-btn" onClick={() => addToCart(product, color, size, qty)}>Add to cart</button><button className="secondary-btn" onClick={() => { addToCart(product, color, size, qty, false); navigate({ page: 'checkout' }); }}>Buy now</button><button className={`icon-action ${wishlist.includes(product.id) ? 'saved' : ''}`} onClick={() => toggleWishlist(product.id)}><Heart fill="currentColor" size={18} /></button></div>
          <div className="delivery-box"><Truck size={19} /><span>Express delivery in 2-4 days. Free shipping over $300.</span></div>
        </aside>
      </section>
      <section className="details-grid">
        <InfoPanel title="Description" lines={[product.description, 'Designed for a premium customer journey with variant selection, inventory messaging, and conversion-focused actions.']} />
        <InfoPanel title="Specifications" lines={product.specs} />
        <InfoPanel title="Reviews" lines={[`${product.reviews} verified customer reviews`, 'Customers highlight material quality, packaging, and fast delivery.', 'Average rating stays above premium retail benchmarks.']} />
      </section>
      <SectionTitle title="Related products" />
      <div className="products grid">{Array.from(new Map(products.filter((item) => item.category === product.category && item.id !== product.id).concat(products).map((item) => [item.id, item])).values()).slice(0, 4).map((item) => <ProductCard key={item.id} product={item} navigate={navigate} addToCart={(p) => addToCart(p, p.colors[0], p.sizes[0], 1)} toggleWishlist={toggleWishlist} wishlist={wishlist} />)}</div>
      <SectionTitle title="Recently viewed" />
      <div className="mini-strip">{products.slice(0, 4).map((item) => <button key={item.id} onClick={() => navigate({ page: 'product', productId: item.id })}><img src={item.images[0]} alt={item.name} /><span>{item.name}</span></button>)}</div>
    </div>
  );
}

function CartPage(props: { navigate: (r: RouteState) => void; cart: CartItem[]; saved: CartItem[]; updateQty: (id: number, c: string, s: string, d: 1 | -1) => void; removeCart: (i: CartItem) => void; saveForLater: (i: CartItem) => void; addToCart: (p: Product) => void; coupon: string; setCoupon: (v: string) => void; applyCoupon: () => void; subtotal: number; discount: number; shipping: number; taxes: number; total: number }) {
  return (
    <div className="cart-page page-enter">
      <PageHead title="Cart" text="A full cart experience with quantity controls, removal, save for later, coupon, shipping estimate, and order totals." />
      <div className="cart-layout">
        <section className="cart-list">
          {props.cart.length ? props.cart.map((item) => <CartLine key={`${item.product.id}-${item.color}-${item.size}`} item={item} updateQty={props.updateQty} removeCart={props.removeCart} saveForLater={props.saveForLater} />) : <Empty title="Your cart is empty" text="Add products from the shop to start checkout." action="Continue shopping" onClick={() => props.navigate({ page: 'shop' })} />}
          {props.saved.length > 0 && <><SectionTitle title="Saved for later" />{props.saved.map((item) => <article className="saved-line" key={`${item.product.id}-${item.color}-${item.size}`}><img src={item.product.images[0]} alt={item.product.name} /><strong>{item.product.name}</strong><button onClick={() => props.addToCart(item.product)}>Move to cart</button></article>)}</>}
        </section>
        <OrderSummary {...props} />
      </div>
    </div>
  );
}

function CheckoutPage({ step, setStep, submit, cart, subtotal, discount, shipping, taxes, total, loading, navigate }: { step: number; setStep: (n: number) => void; submit: (e: FormEvent<HTMLFormElement>) => void; cart: CartItem[]; subtotal: number; discount: number; shipping: number; taxes: number; total: number; loading: boolean; navigate: (r: RouteState) => void }) {
  const labels = ['Shipping Address', 'Delivery Method', 'Payment', 'Review', 'Confirmation'];
  return (
    <div className="checkout-page page-enter">
      <PageHead title="Checkout" text="Five-step checkout with validation, delivery choice, payment fields, review, loading, and confirmation routing." />
      <div className="steps">{labels.map((label, index) => <button key={label} className={step >= index + 1 ? 'active' : ''} onClick={() => setStep(index + 1)}><span>{index + 1}</span>{label}</button>)}</div>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={submit}>
          {step === 1 && <><label>Full name<input required placeholder="Ayesha Khan" /></label><label>Email<input required type="email" placeholder="client@example.com" /></label><label>Address<input required placeholder="Street, house, apartment" /></label><div className="form-row"><label>City<input required placeholder="Lahore" /></label><label>Postal code<input required placeholder="54000" /></label></div></>}
          {step === 2 && <div className="choice-grid"><label><input required name="delivery" type="radio" defaultChecked /> Express / 2-4 days / $18</label><label><input required name="delivery" type="radio" /> Standard / 5-7 days / Free over $300</label><label><input required name="delivery" type="radio" /> Boutique pickup / Tomorrow</label></div>}
          {step === 3 && <><label>Card number<input required inputMode="numeric" placeholder="4242 4242 4242 4242" /></label><div className="form-row"><label>Expiry<input required placeholder="12/29" /></label><label>CVC<input required placeholder="123" /></label></div><label>Name on card<input required placeholder="Ayesha Khan" /></label></>}
          {step === 4 && <div className="review-box"><h3>Review order</h3>{cart.map((item) => <p key={`${item.product.id}-${item.size}`}>{item.qty}x {item.product.name} / {item.color} / {item.size}</p>)}<strong>Total ${total}</strong></div>}
          {step === 5 && <div className="success-state"><Check size={28} /><h3>Ready to place order</h3><p>Press continue to trigger loading and confirmation.</p></div>}
          <div className="checkout-actions"><button type="button" className="secondary-btn" onClick={() => step === 1 ? navigate({ page: 'cart' }) : setStep(step - 1)}>Back</button><button className="primary-btn" disabled={!cart.length || loading}>{loading ? 'Processing...' : step < 4 ? 'Continue' : 'Place order'}<ArrowRight size={17} /></button></div>
        </form>
        <OrderSummary cart={cart} coupon="" setCoupon={() => {}} applyCoupon={() => {}} subtotal={subtotal} discount={discount} shipping={shipping} taxes={taxes} total={total} navigate={navigate} />
      </div>
    </div>
  );
}

function ConfirmationPage({ navigate, orderId }: { navigate: (r: RouteState) => void; orderId: string }) {
  return (
    <div className="confirmation-page page-enter">
      <section className="success-hero">
        <span><Check size={30} /></span>
        <p className="eyebrow">Order confirmed</p>
        <h1>Thank you. Your order is confirmed.</h1>
        <p>Order {orderId} has been placed. A confirmation email, receipt, and shipment updates are ready in the customer account flow.</p>
        <div className="hero-actions">
          <button className="primary-btn" onClick={() => navigate({ page: 'track', orderId })}>Track order</button>
          <button className="secondary-btn" onClick={() => navigate({ page: 'shop' })}>Continue shopping</button>
          <button className="secondary-btn" onClick={() => navigate({ page: 'orders' })}>View order history</button>
        </div>
      </section>
    </div>
  );
}

function AccountPage({ page, navigate, orders, notify }: { page: Page; navigate: (r: RouteState) => void; orders: { id: string; date: string; total: number; status: string; items: string[] }[]; notify: (m: string) => void }) {
  const menu: [Page, string][] = [['account', 'Dashboard'], ['profile', 'Profile'], ['orders', 'Order History'], ['addresses', 'Saved Addresses'], ['payments', 'Payment Methods'], ['notifications', 'Notifications']];
  return (
    <div className="account-layout page-enter">
      <aside className="account-menu">{menu.map(([target, label]) => <button className={page === target ? 'active' : ''} key={target} onClick={() => navigate({ page: target })}>{label}</button>)}</aside>
      <section className="account-content">
        {page === 'account' && <><PageHead title="My Account" text="Customer dashboard with profile, recent orders, saved addresses, payment methods, and notifications." /><div className="metric-grid"><Metric label="Orders" value="12" /><Metric label="Saved items" value="6" /><Metric label="Rewards" value="$48" /></div></>}
        {page === 'profile' && <FormCard title="Profile" fields={['Full name', 'Email address', 'Phone number']} button="Save profile" notify={notify} />}
        {page === 'orders' && <><PageHead title="Order History" text="Review all previous orders and open order details." />{orders.map((order) => <article className="order-card" key={order.id}><strong>{order.id}</strong><span>{order.date}</span><span>{order.status}</span><b>${order.total}</b><button onClick={() => navigate({ page: 'orderDetail', orderId: order.id })}>View details</button></article>)}</>}
        {page === 'orderDetail' && <><PageHead title={`Order ${orders[0].id}`} text="Detailed order state, shipment progress, and line items." /><div className="policy-card"><h3>{orders[0].status}</h3><p>{orders[0].items.join(', ')}</p><button className="primary-btn" onClick={() => navigate({ page: 'track', orderId: orders[0].id })}>Track shipment</button></div></>}
        {page === 'addresses' && <FormCard title="Saved Addresses" fields={['Home address', 'Office address', 'Delivery instructions']} button="Save addresses" notify={notify} />}
        {page === 'payments' && <FormCard title="Saved Payment Methods" fields={['Card ending 4242', 'Billing ZIP', 'Invoice email']} button="Save payment method" notify={notify} />}
        {page === 'notifications' && <div className="policy-card"><PageHead title="Notifications" text="Manage order, shipment, product restock, and promotion alerts." />{['Order updates', 'Restock alerts', 'Promotions', 'Account security'].map((item) => <label className="toggle" key={item}>{item}<input type="checkbox" defaultChecked /></label>)}</div>}
      </section>
    </div>
  );
}

function CollectionsPage({ navigate }: { navigate: (r: RouteState) => void }) {
  return <SimpleGrid title="Collections" text="Curated premium edits for seasonal shopping." items={unique('collection')} click={(item) => navigate({ page: 'shop' })} />;
}

function CategoriesPage({ navigate }: { navigate: (r: RouteState) => void }) {
  return <SimpleGrid title="Categories" text="Browse category detail pages with shop filters already available." items={unique('category')} click={(item) => navigate({ page: 'category', category: item })} />;
}

function WishlistPage({ navigate, wishlist, toggleWishlist, addToCart }: { navigate: (r: RouteState) => void; wishlist: number[]; toggleWishlist: (id: number) => void; addToCart: (p: Product) => void }) {
  const items = products.filter((item) => wishlist.includes(item.id));
  return <div className="page-enter"><PageHead title="Wishlist" text="Saved products can be removed, opened, or moved to the cart." />{items.length ? <div className="products grid">{items.map((product) => <ProductCard key={product.id} product={product} navigate={navigate} addToCart={addToCart} toggleWishlist={toggleWishlist} wishlist={wishlist} />)}</div> : <Empty title="No saved products" text="Use the heart action on any product." action="Shop products" onClick={() => navigate({ page: 'shop' })} />}</div>;
}

function TrackOrderPage({ trackId, setTrackId }: { trackId: string; setTrackId: (v: string) => void }) {
  return <div className="page-enter"><PageHead title="Track Order" text="Frontend order tracking flow with shipment stages." /><section className="track-card"><div className="track-input"><input value={trackId} onChange={(e) => setTrackId(e.target.value)} /><button className="primary-btn">Track</button></div>{['Order placed', 'Packed', 'In transit', 'Out for delivery', 'Delivered'].map((step, index) => <article className={index < 3 ? 'done' : ''} key={step}><span>{index < 3 ? <Check size={16} /> : index + 1}</span><strong>{step}</strong><p>{index < 3 ? 'Completed' : 'Pending update'}</p></article>)}</section></div>;
}

function AuthPage({ page, navigate, notify }: { page: Page; navigate: (r: RouteState) => void; notify: (m: string) => void }) {
  const title = page === 'login' ? 'Login' : page === 'register' ? 'Register' : page === 'forgot' ? 'Forgot Password' : 'Reset Password';
  return <div className="auth-wrap page-enter"><form className="auth-card" onSubmit={(e) => { e.preventDefault(); notify(`${title} submitted`); navigate({ page: 'account' }); }}><h1>{title}</h1>{page === 'register' && <label>Name<input required placeholder="Your name" /></label>}<label>Email<input required type="email" placeholder="you@example.com" /></label>{page !== 'forgot' && <label>Password<input required type="password" placeholder="••••••••" /></label>}{page === 'reset' && <label>Confirm password<input required type="password" placeholder="••••••••" /></label>}<button className="primary-btn">{title}</button><div className="auth-links"><button type="button" onClick={() => navigate({ page: 'login' })}>Login</button><button type="button" onClick={() => navigate({ page: 'register' })}>Register</button><button type="button" onClick={() => navigate({ page: 'forgot' })}>Forgot?</button></div></form></div>;
}

function ContentPage({ page, navigate }: { page: Page; navigate: (r: RouteState) => void }) {
  if (page === 'notFound') return <Empty title="404 - Page not found" text="This route does not exist in the prototype." action="Go home" onClick={() => navigate({ page: 'home' })} />;
  const title = page === 'faq' ? 'FAQ' : page === 'shipping' ? 'Shipping & Returns' : page === 'privacy' ? 'Privacy Policy' : page === 'terms' ? 'Terms' : page === 'contact' ? 'Contact' : 'About';
  const lines = page === 'shipping' ? policies.shipping : page === 'privacy' ? policies.privacy : page === 'terms' ? policies.terms : page === 'faq' ? ['How long does shipping take? Express orders arrive in 2-4 days.', 'Can I return items? Yes, within 30 days.', 'Is this production ready? It is a frontend prototype ready for backend integration.'] : page === 'contact' ? ['Email: concierge@maisonvogue.test', 'Phone: +1 555 0148', 'Support hours: Monday-Friday, 9 AM-6 PM'] : ['Maison Vogue is a premium fashion commerce frontend built for client presentation and production handoff.', 'The experience is designed around discovery, trust, conversion, and account retention.'];
  return <div className="content-page page-enter"><PageHead title={title} text="Professional support and policy pages complete the ecommerce website." />{lines.map((line) => <article className="policy-card" key={line}><p>{line}</p></article>)}</div>;
}

function ProductCard({ product, navigate, addToCart, toggleWishlist, wishlist, list }: { product: Product; navigate: (r: RouteState) => void; addToCart: (p: Product) => void; toggleWishlist: (id: number) => void; wishlist: number[]; list?: boolean }) {
  return (
    <article className={`product-card ${list ? 'list' : ''}`}>
      <button className="product-photo" onClick={() => navigate({ page: 'product', productId: product.id })}>
        <img src={product.images[0]} alt={product.name} />
        <span>{product.tags[0]}</span>
      </button>
      <div className="product-copy">
        <button onClick={() => navigate({ page: 'product', productId: product.id })}>
          <strong>{product.name}</strong>
          <small>{product.brand} / {product.category} / {product.collection}</small>
        </button>
        <div className="product-signals">
          <div className="rating-line"><Star size={14} fill="currentColor" />{product.rating}<em>{product.reviews} reviews</em></div>
          <span className={product.stock <= 10 ? 'low-stock' : 'in-stock'}>{product.stock <= 10 ? 'Low stock' : 'In stock'}</span>
        </div>
        <p>{product.description}</p>
        <div className="swatches" aria-label={`${product.name} colors`}>
          {product.colors.slice(0, 4).map((item) => <i key={item} title={item}>{item.slice(0, 1)}</i>)}
        </div>
        <div className="card-actions">
          <b>${product.price}{product.compareAt && <span>${product.compareAt}</span>}</b>
          <button onClick={() => addToCart(product)}>Add</button>
          <button className={wishlist.includes(product.id) ? 'saved' : ''} onClick={() => toggleWishlist(product.id)}><Heart size={17} fill="currentColor" /></button>
        </div>
      </div>
    </article>
  );
}

function CartLine({ item, updateQty, removeCart, saveForLater }: { item: CartItem; updateQty: (id: number, c: string, s: string, d: 1 | -1) => void; removeCart: (i: CartItem) => void; saveForLater: (i: CartItem) => void }) {
  return <article className="cart-line"><img src={item.product.images[0]} alt={item.product.name} /><div><strong>{item.product.name}</strong><p>{item.color} / {item.size}</p><span>${item.product.price}</span></div><div className="quantity"><button onClick={() => updateQty(item.product.id, item.color, item.size, -1)}><Minus size={14} /></button><b>{item.qty}</b><button onClick={() => updateQty(item.product.id, item.color, item.size, 1)}><Plus size={14} /></button></div><button onClick={() => saveForLater(item)}>Save for later</button><button onClick={() => removeCart(item)}><Trash2 size={17} /></button></article>;
}

function CartDrawer({ open, close, navigate, cart, updateQty, removeCart, saveForLater, subtotal, discount, shipping, taxes, total }: { open: boolean; close: () => void; navigate: (r: RouteState) => void; cart: CartItem[]; updateQty: (id: number, c: string, s: string, d: 1 | -1) => void; removeCart: (i: CartItem) => void; saveForLater: (i: CartItem) => void; subtotal: number; discount: number; shipping: number; taxes: number; total: number }) {
  return <><button className={`scrim ${open ? 'open' : ''}`} onClick={close} aria-label="Close cart" /><aside className={`cart-drawer ${open ? 'open' : ''}`}><header><h2>Cart</h2><button onClick={close}><X size={20} /></button></header><div className="drawer-items">{cart.length ? cart.map((item) => <CartLine key={`${item.product.id}-${item.color}-${item.size}`} item={item} updateQty={updateQty} removeCart={removeCart} saveForLater={saveForLater} />) : <Empty title="Cart is empty" text="Add a product to begin checkout." action="Shop now" onClick={() => { close(); navigate({ page: 'shop' }); }} />}</div><footer><Totals subtotal={subtotal} discount={discount} shipping={shipping} taxes={taxes} total={total} /><button className="primary-btn full" disabled={!cart.length} onClick={() => { close(); navigate({ page: 'checkout' }); }}>Checkout</button><button className="secondary-btn full" onClick={() => { close(); navigate({ page: 'shop' }); }}>Continue shopping</button></footer></aside></>;
}

function OrderSummary({ coupon, setCoupon, applyCoupon, subtotal, discount, shipping, taxes, total, navigate }: any) {
  return <aside className="summary-card"><h3>Order summary</h3>{setCoupon && <div className="coupon"><input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Coupon code" /><button onClick={applyCoupon}>Apply</button></div>}<div className="shipping-estimate"><MapPin size={17} /> Shipping estimate: 2-4 business days</div><Totals subtotal={subtotal} discount={discount} shipping={shipping} taxes={taxes} total={total} />{navigate && <button className="primary-btn full" onClick={() => navigate({ page: 'checkout' })}>Checkout</button>}</aside>;
}

function Totals({ subtotal, discount, shipping, taxes, total }: { subtotal: number; discount: number; shipping: number; taxes: number; total: number }) {
  return <div className="totals"><p><span>Subtotal</span><b>${subtotal}</b></p><p><span>Discount</span><b>-${discount}</b></p><p><span>Shipping</span><b>${shipping}</b></p><p><span>Taxes</span><b>${taxes}</b></p><p className="grand"><span>Total</span><b>${total}</b></p></div>;
}

function ServiceBand({ navigate }: { navigate: (r: RouteState) => void }) {
  return <section className="service-band"><button onClick={() => navigate({ page: 'shipping' })}><Truck /> Shipping & returns</button><button onClick={() => navigate({ page: 'faq' })}><RotateCcw /> FAQ</button><button onClick={() => navigate({ page: 'contact' })}><Phone /> Contact concierge</button><button onClick={() => navigate({ page: 'privacy' })}><Lock /> Privacy</button></section>;
}

function Breadcrumb({ items, navigate }: { items: string[]; navigate: (r: RouteState) => void }) {
  return <div className="breadcrumb"><button onClick={() => navigate({ page: 'home' })}><Home size={14} /> Home</button>{items.slice(1).map((item) => <span key={item}>/ {item}</span>)}</div>;
}

function FilterSelect({ label, value, setValue, values }: { label: string; value: string; setValue: (v: string) => void; values: string[] }) {
  return <div className="filter-block"><span>{label}</span><select value={value} onChange={(e) => setValue(e.target.value)}>{values.map((item) => <option key={item}>{item}</option>)}</select></div>;
}

function Selector({ label, values, value, setValue }: { label: string; values: string[]; value: string; setValue: (v: string) => void }) {
  return <div className="selector"><span>{label}</span><div>{values.map((item) => <button className={value === item ? 'active' : ''} key={item} onClick={() => setValue(item)}>{item}</button>)}</div></div>;
}

function PageHead({ title, text }: { title: string; text: string }) {
  return <header className="page-head"><p className="eyebrow"><Sparkles size={15} /> Maison Vogue</p><h1>{title}</h1><p>{text}</p></header>;
}

function SectionTitle({ title }: { title: string }) {
  return <h2 className="section-title">{title}</h2>;
}

function InfoPanel({ title, lines }: { title: string; lines: string[] }) {
  return <article className="info-panel"><h3>{title}</h3>{lines.map((line) => <p key={line}>{line}</p>)}</article>;
}

function SimpleGrid({ title, text, items, click }: { title: string; text: string; items: string[]; click: (item: string) => void }) {
  return <div className="page-enter"><PageHead title={title} text={text} /><div className="collection-grid">{items.map((item, index) => <button key={item} onClick={() => click(item)}><img src={products[index % products.length].images[0]} alt={item} /><span>{item}</span><ChevronRight size={18} /></button>)}</div></div>;
}

function FormCard({ title, fields, button, notify }: { title: string; fields: string[]; button: string; notify: (m: string) => void }) {
  return <form className="form-card" onSubmit={(e) => { e.preventDefault(); notify(`${title} saved`); }}><h2>{title}</h2>{fields.map((field) => <label key={field}>{field}<input required placeholder={field} /></label>)}<button className="primary-btn">{button}</button></form>;
}

function Metric({ label, value }: { label: string; value: string }) {
  return <article className="metric"><span>{label}</span><strong>{value}</strong></article>;
}

function Empty({ title, text, action, onClick }: { title: string; text: string; action: string; onClick: () => void }) {
  return <div className="empty"><ShoppingBag size={28} /><h3>{title}</h3><p>{text}</p><button className="primary-btn" onClick={onClick}>{action}</button></div>;
}

function unique(key: 'category' | 'brand' | 'collection') {
  return Array.from(new Set(products.map((product) => product[key])));
}
