"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Check, Grid2X2, Heart, LayoutGrid, Minus, Plus, ShieldCheck, Search, Trash2, MapPin, PackageCheck, CreditCard, UserRound, LockKeyhole, Mail, ChevronRight, ShoppingCart, Tag as TagIcon, CalendarDays, ChevronDown, Camera, List, SlidersHorizontal, Loader2, Truck } from "lucide-react";
import type { ProductType } from "@/types/product.type";
import type { CategoryType } from "@/types/category.type";
import { useCommerce } from "@/lib/commerce";
import { accountApi } from "@/api/services/routmisr.service";
import ProductCard from "@/Componats/ProductCard/ProductCard";
import vegetablesImage from "@/assets/images/vegetables.jpg";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/shipping";

const API = "https://ecommerce.routemisr.com/api/v1";
const money = (value: number) => `${new Intl.NumberFormat("en-US").format(value)} EGP`;

function useProducts(categoryId = "", keyword = "") {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [loadedKey, setLoadedKey] = useState("");
  const requestKey = `${categoryId}|${keyword}`;
  useEffect(() => { const query = new URLSearchParams(); if (categoryId) query.set("category", categoryId); if (keyword) query.set("keyword", keyword); const suffix = query.size ? `?${query.toString()}` : ""; let active = true; fetch(`${API}/products${suffix}`).then((res) => res.ok ? res.json() : null).then((json) => { if (active) setProducts(Array.isArray(json?.data) ? json.data : []); }).catch(() => { if (active) setProducts([]); }).finally(() => { if (active) setLoadedKey(requestKey); }); return () => { active = false; }; }, [categoryId, keyword, requestKey]);
  return { products, loading: loadedKey !== requestKey };
}

function SectionHeading({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return <div className="section-heading"><div>{eyebrow && <span className="green-kicker">{eyebrow}</span>}<h1>{title}</h1>{text && <p>{text}</p>}</div></div>;
}

function ProductTile({ product }: { product: ProductType }) {
  const { addToCart, toggleWishlist, wishlist } = useCommerce();
  const saved = wishlist.some((item) => item._id === product._id);
  const price = product.priceAfterDiscount || product.price;
  return <article className="product-tile">
    <div className="product-photo"><Link href={`/products/${product._id}`}><img src={product.imageCover} alt={product.title} loading="lazy" /></Link>
      <button className={`photo-action ${saved ? "saved" : ""}`} onClick={() => { toggleWishlist(product); toast.success(saved ? "Removed from wishlist" : "Added to wishlist"); }} aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}><Heart size={18} fill={saved ? "currentColor" : "none"} /></button>
      {product.priceAfterDiscount && <span className="sale-tag">-{Math.round((1 - product.priceAfterDiscount / product.price) * 100)}%</span>}
      <button className="quick-add" onClick={() => { addToCart(product); toast.success("Added to cart"); }}><Plus size={17} /> Add to cart</button>
    </div>
    <div className="product-copy"><span className="product-category">{product.category?.name || "FreshCart"}</span><Link href={`/products/${product._id}`} className="product-name">{product.title}</Link>
      <div className="rating"><span>★★★★★</span><small>{Number(product.ratingsAverage || 0).toFixed(1)} ({product.ratingsQuantity || 0})</small></div>
      <div className="product-price"><b>{money(price)}</b>{product.priceAfterDiscount && <del>{money(product.price)}</del>}</div>
    </div>
  </article>;
}

export function CatalogPage({ mode = "products", heading, search = "", categoryId = "", brand = "" }: { mode?: "products" | "search"; heading?: string; search?: string; categoryId?: string; brand?: string }) {
  const { products, loading } = useProducts(categoryId, search);
  const query = search;
  const routeCategory = categoryId;
  const routeBrand = brand;
  const filtered = useMemo(() => {
    let result = [...products];
    if (query.trim()) result = result.filter((p) => `${p.title} ${p.category?.name} ${p.brand?.name}`.toLowerCase().includes(query.toLowerCase()));
    if (routeCategory) result = result.filter((p) => p.category?._id === routeCategory);
    if (routeBrand) result = result.filter((p) => p.brand?.name?.toLowerCase() === routeBrand.toLowerCase());
    return result;
  }, [products, query, routeCategory, routeBrand]);
  const categoryTitle = products.find((p) => p.category?._id === routeCategory)?.category.name;
  const title = heading || categoryTitle || routeBrand || (mode === "search" ? "Search results" : "All Products");
  return <main className="catalog-page">
    <section className="page-banner"><div className="wrap"><div className="breadcrumbs light"><Link href="/">Home</Link><ChevronRight size={14}/>{mode === "search" ? "Search" : "All Products"}</div><div className="banner-heading"><span className="banner-icon"><Grid2X2 /></span><div><h1>{title}</h1><p>{mode === "search" && query ? `Search results for “${query}”` : "Explore our complete product collection"}</p></div></div></div></section>
    <section className="wrap catalog-results"><span>Showing {filtered.length} products</span>
      {loading ? <div className="loading-grid">{Array.from({length: 8}, (_,i) => <div className="skeleton" key={i} />)}</div> : filtered.length ? <ProductCard products={filtered} /> : <div className="empty-state"><Search size={30} /><h2>{query ? "No products found" : "Products are on their way"}</h2><p>Try another search or explore our latest collection.</p><Link className="button-primary" href="/products">Browse all products</Link></div>}
    </section>
  </main>;
}

export function ProductsSearchPage({ search = "" }: { search?: string }) {
  const { products, loading } = useProducts();
  const router = useRouter();
  const [term, setTerm] = useState(search);
  const [categoryFilter, setCategoryFilter] = useState<string[]>([]);
  const [brandFilter, setBrandFilter] = useState<string[]>([]);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(Number.POSITIVE_INFINITY);
  const [sort, setSort] = useState("relevance");
  const [listView, setListView] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);
  const categories = [...new Map(products.filter((p) => p.category?._id && p.category.name).map((p) => [p.category._id, p.category.name])).entries()];
  const brands = [...new Map(products.filter((p) => p.brand?._id && p.brand.name).map((p) => [p.brand._id, p.brand.name])).entries()];
  const filtered = useMemo(() => {
    const result = products.filter((product) => {
      const query = search.trim().toLowerCase();
      const matchesQuery = !query || `${product.title} ${product.category?.name} ${product.brand?.name}`.toLowerCase().includes(query);
      const matchesCategory = !categoryFilter.length || categoryFilter.includes(product.category?._id || "");
      const matchesBrand = !brandFilter.length || brandFilter.includes(product.brand?._id || "");
      const price = product.priceAfterDiscount || product.price;
      return matchesQuery && matchesCategory && matchesBrand && price >= min && price <= max;
    });
    if (sort === "price-low") result.sort((a,b) => (a.priceAfterDiscount || a.price) - (b.priceAfterDiscount || b.price));
    if (sort === "price-high") result.sort((a,b) => (b.priceAfterDiscount || b.price) - (a.priceAfterDiscount || a.price));
    if (sort === "rating") result.sort((a,b) => b.ratingsAverage - a.ratingsAverage);
    return result;
  }, [products, search, categoryFilter, brandFilter, min, max, sort]);
  const pageSize = 12;
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);
  function toggleFilter(value: string, values: string[], setter: (next: string[]) => void) {
    setter(values.includes(value) ? values.filter((item) => item !== value) : [...values, value]);
    setPage(1);
  }
  return <main className="search-page wrap">
    <div className="breadcrumbs"><Link href="/">Home</Link><ChevronRight size={14}/> Search Results</div>
    <form className="search-page-form" onSubmit={(event) => { event.preventDefault(); router.push(`/search?q=${encodeURIComponent(term)}`); }}><Search size={18}/><input aria-label="Search products" value={term} onChange={(event) => setTerm(event.target.value)} placeholder="Search for products..."/><button type="submit" aria-label="Submit search"><Search size={18}/></button></form>
    <div className="search-layout"><aside className={`search-filters ${showFilters ? "open" : ""}`}><section><h2>Categories</h2><div className="filter-checks">{categories.map(([id,name]) => <label key={id}><input type="checkbox" checked={categoryFilter.includes(id)} onChange={() => toggleFilter(id,categoryFilter,setCategoryFilter)}/>{name}</label>)}</div></section><section><h2>Price Range</h2><div className="price-fields"><label>Min (EGP)<input type="number" min="0" value={min || ""} onChange={(event) => setMin(Number(event.target.value) || 0)}/></label><label>Max (EGP)<input type="number" min="0" placeholder="No limit" value={Number.isFinite(max) ? max : ""} onChange={(event) => setMax(Number(event.target.value) || Number.POSITIVE_INFINITY)}/></label></div><div className="price-shortcuts">{[[500,"Under 500"],[1000,"Under 1K"],[5000,"Under 5K"],[10000,"Under 10K"]].map(([value,label]) => <button type="button" key={value} onClick={() => { setMin(0); setMax(Number(value)); setPage(1); }}>{label}</button>)}</div></section><section><h2>Brands</h2><div className="filter-checks">{brands.map(([id,name]) => <label key={id}><input type="checkbox" checked={brandFilter.includes(id)} onChange={() => toggleFilter(id,brandFilter,setBrandFilter)}/>{name}</label>)}</div></section><button type="button" className="clear-filters" onClick={() => { setCategoryFilter([]); setBrandFilter([]); setMin(0); setMax(Number.POSITIVE_INFINITY); setPage(1); }}>Clear all filters</button></aside>
      <section className={`search-results ${listView ? "list-view" : ""}`}><header className="search-results-toolbar"><button type="button" className="mobile-filter-toggle" onClick={() => setShowFilters((open) => !open)}><SlidersHorizontal size={15}/>{showFilters ? "Hide Filters" : "Filters"}</button><div className="view-switch"><button type="button" aria-label="Grid view" className={!listView ? "active" : ""} onClick={() => setListView(false)}><Grid2X2 size={16}/></button><button type="button" aria-label="List view" className={listView ? "active" : ""} onClick={() => setListView(true)}><List size={17}/></button></div><label className="search-sort"><SlidersHorizontal size={15}/> Sort by:<select value={sort} onChange={(event) => setSort(event.target.value)}><option value="relevance">Relevance</option><option value="price-low">Price: Low to High</option><option value="price-high">Price: High to Low</option><option value="rating">Top Rated</option></select></label></header>
        {loading ? <div className="loading-grid">{Array.from({length:8},(_,index)=><div className="skeleton" key={index}/>)}</div> : visible.length ? <ProductCard products={visible} gridClassName="search-product-grid"/> : <div className="empty-state"><Search size={30}/><h2>No products found</h2><p>Try changing your search or filters.</p><button className="button-primary" onClick={() => { setCategoryFilter([]); setBrandFilter([]); setMin(0); setMax(Number.POSITIVE_INFINITY); }}>Clear filters</button></div>}
        {filtered.length > pageSize && <nav className="pagination" aria-label="Search result pages"><button disabled={page === 1} onClick={() => setPage(page - 1)}>‹</button>{Array.from({length:pageCount},(_,index)=><button key={index+1} className={page === index+1 ? "active" : ""} onClick={() => setPage(index+1)}>{index+1}</button>)}<button disabled={page === pageCount} onClick={() => setPage(page+1)}>›</button></nav>}
      </section>
    </div>
  </main>;
}

export function CategoriesPage({ categories }: { categories: CategoryType[] }) {
  const categoryColors = ["#e8f5ec", "#fff2e7", "#f0edff", "#e7f4fa"];
  return <main><section className="page-banner"><div className="wrap"><div className="breadcrumbs light"><Link href="/">Home</Link><ChevronRight size={14} /> Categories</div><div className="banner-heading"><span className="banner-icon"><LayoutGrid /></span><div><h1>All Categories</h1><p>Browse our wide range of product categories</p></div></div></div></section><section className="wrap category-page-grid">
    {categories.length ? categories.map((category, index) => <Link href={`/categories/${category._id}`} key={category._id} className="category-large-card"><div className="category-image" style={{backgroundColor: categoryColors[index % categoryColors.length]}}><img src={category.image} alt={category.name} loading="lazy" /></div><b>{category.name}</b><span>Explore collection <ArrowRight size={15} /></span></Link>) : <div className="empty-state"><LayoutGrid size={32} /><h2>Categories are temporarily unavailable</h2><p>Please check back in a moment.</p></div>}
  </section></main>;
}

export function BrandsPage({ brands }: { brands: { _id: string; name: string; image: string }[] }) {
  return <main className="brands-page"><section className="page-banner brands-banner"><div className="wrap"><div className="breadcrumbs light"><Link href="/">Home</Link><ChevronRight size={14}/> Brands</div><div className="banner-heading"><span className="banner-icon"><TagIcon /></span><div><h1>Top Brands</h1><p>Shop from your favorite brands</p></div></div></div></section><section className="wrap brands-grid">{brands.length ? brands.map((brand) => <Link key={brand._id} href={`/products?brand=${encodeURIComponent(brand.name)}`} className="brand-card"><span className="brand-image"><img src={brand.image} alt={brand.name} loading="lazy" /></span><b>{brand.name}</b></Link>) : <div className="empty-state"><h2>Brands are temporarily unavailable</h2><Link className="button-primary" href="/products">Explore products</Link></div>}</section></main>;
}

export function CartPage() {
  const { cart, setQuantity, removeFromCart } = useCommerce();
  const itemCount = cart.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = cart.reduce((sum, line) => sum + (line.product.priceAfterDiscount || line.product.price) * line.quantity, 0);
  const confirmRemove = async (productId: string, productName: string) => {
    const result = await Swal.fire({
      title: "Remove this item?",
      text: `Are you sure you want to remove ${productName} from your cart?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, remove it",
      cancelButtonText: "No, keep it",
      confirmButtonColor: "#16a34a",
      cancelButtonColor: "#64748b",
      reverseButtons: true,
      focusCancel: true,
    });

    if (result.isConfirmed) removeFromCart(productId);
  };

  const confirmClearCart = async () => {
    const result = await Swal.fire({
      title: "Clear your cart?",
      text: "This will remove all items from your cart.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, clear it",
      cancelButtonText: "No, keep items",
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#64748b",
      reverseButtons: true,
      focusCancel: true,
    });

    if (result.isConfirmed) cart.forEach(({ product }) => removeFromCart(product._id));
  };

  return (
    <main className="store-page wrap cart-page">
      <div className="breadcrumbs"><Link href="/">Home</Link><ChevronRight size={14} /> Shopping Cart</div>
      <header className="cart-heading">
        <span><ShoppingCart size={27} /></span>
        <div><h1>Shopping Cart</h1><p>You have <b>{itemCount} {itemCount === 1 ? "item" : "items"}</b> in your cart</p></div>
      </header>

      {!cart.length ? (
        <div className="empty-state"><ShoppingCartIcon /><h2>Your cart is empty</h2><p>Looks like you haven&apos;t added anything to your cart yet. Start exploring our products!</p><Link className="button-primary" href="/products">Start Shopping <ArrowRight size={17} /></Link></div>
      ) : (
        <div className="cart-layout">
          <section className="cart-list">
            {cart.map(({ product, quantity }) => {
              const unitPrice = product.priceAfterDiscount || product.price;
              return (
                <article className="cart-line" key={product._id}>
                  <Link href={`/products/${product._id}`} className="cart-thumb"><img src={product.imageCover} alt={product.title} /></Link>
                  <div className="cart-line-info">
                    <Link href={`/products/${product._id}`}>{product.title}</Link>
                    <span className="cart-meta"><i>{product.category?.name}</i><small>SKU: {product._id.slice(-6).toUpperCase()}</small></span>
                    <b className="cart-unit-price">{money(unitPrice)} <small>per unit</small></b>
                    <div className="qty-control">
                      <button aria-label="Decrease quantity" onClick={() => quantity > 1 ? setQuantity(product._id, quantity - 1) : void confirmRemove(product._id, product.title)}><Minus size={14} /></button>
                      <b>{quantity}</b>
                      <button aria-label="Increase quantity" disabled={quantity >= product.quantity} onClick={() => setQuantity(product._id, quantity + 1)}><Plus size={14} /></button>
                    </div>
                    <span className={`stock-label ${product.quantity > 0 ? "" : "out-of-stock"}`}>{product.quantity > 0 ? "✓ In Stock" : "Out of Stock"}</span>
                  </div>
                  <div className="cart-line-end">
                    <small>Total</small><b>{money(unitPrice * quantity)}</b>
                    <button aria-label={`Remove ${product.title}`} className="remove-button" onClick={() => void confirmRemove(product._id, product.title)}><Trash2 size={17} /></button>
                  </div>
                </article>
              );
            })}
            <div className="cart-list-actions">
              <Link href="/products" className="continue-link">← Continue Shopping</Link>
              <button className="clear-cart" onClick={() => void confirmClearCart()}><Trash2 size={14} /> Clear all items</button>
            </div>
          </section>
          <aside className="summary-card">
            <header className="summary-title"><h2><LockKeyhole size={17} /> Order Summary</h2><p>{itemCount} {itemCount === 1 ? "item" : "items"} in your cart</p></header>
            <div className="shipping-callout"><span><Truck size={18} /></span><p><b>{subtotal >= FREE_SHIPPING_THRESHOLD ? "Free Shipping!" : "Free shipping over 500 EGP"}</b><small>{subtotal >= FREE_SHIPPING_THRESHOLD ? "You qualify for free delivery" : `Add ${money(FREE_SHIPPING_THRESHOLD - subtotal)} for free delivery`}</small></p></div>
            <div><span>Subtotal</span><b>{money(subtotal)}</b></div>
            <div><span>Shipping</span><b className={subtotal >= FREE_SHIPPING_THRESHOLD ? "free-shipping" : ""}>{subtotal >= FREE_SHIPPING_THRESHOLD ? "FREE" : money(subtotal ? 45 : 0)}</b></div>
            <div className="summary-total"><span>Total</span><b>{money(subtotal + (subtotal && subtotal < FREE_SHIPPING_THRESHOLD ? 45 : 0))}</b></div>
            <button type="button" className="promo-button" onClick={() => toast("Promo codes are applied at checkout")}><TagIcon size={15}/>&nbsp; Apply Promo Code</button>
            <Link className="button-primary full-button secure-button" href="/checkout"><LockKeyhole size={16}/>&nbsp; Secure Checkout</Link>
            <small><ShieldCheck size={15} /> Secure Payment&nbsp; | &nbsp;<Truck size={14}/> Fast Delivery</small>
            <Link href="/products" className="summary-continue">← Continue Shopping</Link>
          </aside>
        </div>
      )}
    </main>
  );
}

function ShoppingCartIcon() { return <span className="empty-cart-icon"><ShoppingCart size={28}/></span>; }

const accountNav = [{ href: "/profile", label: "Personal information", icon: UserRound }, { href: "/profile/addresses", label: "My addresses", icon: MapPin }, { href: "/profile/orders", label: "My orders", icon: PackageCheck }, { href: "/wishlist", label: "Wishlist", icon: Heart }, { href: "/profile/settings", label: "Settings", icon: LockKeyhole }];
export function AccountLayout({ active, children, userName = "Usama Mohamed" }: { active: string; children: React.ReactNode; userName?: string }) {
  return <main className="account-page"><section className="page-banner"><div className="wrap"><div className="breadcrumbs light"><Link href="/">Home</Link><ChevronRight size={14}/> My Account</div><div className="banner-heading"><span className="banner-icon"><UserRound /></span><div><h1>My Account</h1><p>Manage your addresses and account settings</p></div></div></div></section><div className="store-page wrap account-layout"><aside className="account-sidebar"><div className="account-sidebar-title">My Account</div>{accountNav.map(({href,label,icon:Icon}) => <Link key={href} href={href} className={active === href ? "selected" : ""}><Icon size={18}/>{label}<ChevronRight className="account-chevron" size={15}/></Link>)}</aside><section className="account-content">{children}</section></div></main>;
}

export function ProfilePage({ page, userName = "Usama Mohamed", email = "usama@example.com" }: { page: "profile" | "addresses" | "settings"; userName?: string; email?: string }) {
  const isAddress = page === "addresses";
  const isSettings = page === "settings";
  const active = isAddress ? "/profile/addresses" : isSettings ? "/profile/settings" : "/profile";
  return <AccountLayout active={active} userName={userName}><div className="account-panel-head"><div><span className="green-kicker">YOUR ACCOUNT</span><h1>{isAddress ? "My addresses" : isSettings ? "Account settings" : "Personal information"}</h1><p>{isAddress ? "Save your delivery addresses for a faster checkout." : isSettings ? "Keep your account secure and up to date." : "View and update your personal details."}</p></div>{isAddress && <button className="button-primary" onClick={() => document.getElementById("address-form")?.scrollIntoView({behavior:"smooth"})}><Plus size={16}/> Add address</button>}</div>
    {isAddress ? <><div className="address-card"><div><span className="address-label">HOME · DEFAULT</span><b>{userName}</b><p>123 Commerce Street<br/>New York, NY 10001<br/>United States</p><small>+1 (800) 123-4567</small></div><button className="text-button">Edit</button></div><form id="address-form" className="form-card" onSubmit={(e) => e.preventDefault()}><h2>Add a new address</h2><div className="form-grid"><label>Full name<input placeholder="Your name"/></label><label>Phone number<input placeholder="+1 234 567 890"/></label><label className="wide-field">Street address<input placeholder="Street and house number"/></label><label>City<input placeholder="City"/></label><label>Postal code<input placeholder="Postal code"/></label></div><button className="button-primary">Save address</button></form></> : isSettings ? <div className="form-card"><h2>Change password</h2><form className="form-grid" onSubmit={(e) => e.preventDefault()}><label className="wide-field">Current password<input type="password" placeholder="Enter current password"/></label><label>New password<input type="password" placeholder="At least 8 characters"/></label><label>Confirm new password<input type="password" placeholder="Repeat new password"/></label><div className="wide-field"><button className="button-primary">Update password</button></div></form><hr/><h2>Notifications</h2><label className="switch-row"><span><b>Order updates</b><small>Receive updates about your purchases.</small></span><input type="checkbox" defaultChecked/></label><label className="switch-row"><span><b>Offers and news</b><small>Get seasonal offers and new arrivals.</small></span><input type="checkbox" defaultChecked/></label></div> : <div className="form-card"><div className="profile-summary"><span>{userName.charAt(0).toUpperCase()}</span><div><h2>{userName}</h2><p>FreshCart member</p></div><button className="text-button">Change photo</button></div><form className="form-grid" onSubmit={(e) => e.preventDefault()}><label>First name<input defaultValue={userName.split(" ")[0]}/></label><label>Last name<input defaultValue={userName.split(" ").slice(1).join(" ")}/></label><label>Email address<input type="email" defaultValue={email}/></label><label>Phone number<input defaultValue="+1 (800) 123-4567"/></label><div className="wide-field"><button className="button-primary">Save changes</button></div></form></div>}
  </AccountLayout>;
}

export function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useCommerce();
  return <main className="wishlist-page"><header className="wishlist-heading wrap"><div className="breadcrumbs"><Link href="/">Home</Link><ChevronRight size={14}/> Wishlist</div><div className="wishlist-title"><span><Heart size={21} fill="currentColor"/></span><div><h1>My Wishlist</h1><p>{wishlist.length} items saved</p></div></div></header>{wishlist.length ? <section className="wishlist-table wrap"><div className="wishlist-table-head"><span>Product</span><span>Price</span><span>Status</span><span>Actions</span></div>{wishlist.map((product) => <article className="wishlist-row" key={product._id}><div className="wishlist-product"><Link href={`/products/${product._id}`}><img src={product.imageCover} alt={product.title}/></Link><span><Link href={`/products/${product._id}`}>{product.title}</Link><small>{product.category?.name}</small></span></div><div className="wishlist-price"><b>{money(product.priceAfterDiscount || product.price)}</b>{product.priceAfterDiscount && <del>{money(product.price)}</del>}</div><span className={`wishlist-stock ${product.quantity > 0 ? "" : "out"}`}><i/> {product.quantity > 0 ? "In Stock" : "Out of Stock"}</span><div className="wishlist-actions"><button disabled={!product.quantity} onClick={() => { addToCart(product); toast.success("Added to cart"); }}><ShoppingCart size={15}/> Add to Cart</button><button aria-label="Remove from wishlist" onClick={() => { toggleWishlist(product); toast.success("Removed from wishlist"); }}><Trash2 size={16}/></button></div></article>)}</section> : <section className="empty-state wishlist-empty wrap"><Heart size={30}/><h2>Your wishlist is empty</h2><p>Browse products and save your favorites here. <Link href="/login" className="text-green-600 underline">Sign In</Link> to sync your wishlist across devices.</p><Link className="button-primary" href="/products">Browse Products <ArrowRight size={17}/></Link></section>}<Link className="wishlist-continue wrap" href="/products">← Continue Shopping</Link></main>;
}

export function CheckoutPage() {
  const { cart } = useCommerce();
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<"cash" | "card">("cash");
  const [addressData, setAddressData] = useState({
    city: "",
    street: "",
    phone: "",
  });

  const total = cart.reduce((sum, line) => sum + (line.product.priceAfterDiscount || line.product.price) * line.quantity, 0);
  const shipping = total >= 500 ? 0 : 45;
  const grandTotal = total + shipping;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!addressData.city || !addressData.street || !addressData.phone) {
      toast.error("Please fill in all address fields");
      return;
    }

    setIsProcessing(true);

    try {
      const shippingAddress = {
        city: addressData.city,
        street: addressData.street,
        phone: addressData.phone,
      };

      if (selectedPayment === "card") {
        // Online payment - create checkout session
        const response = await fetch("/api/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            cartId: "current", // The backend should get this from the session
            shippingAddress,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to create checkout session");
        }

        // Redirect to payment gateway
        if (data.session?.url) {
          window.location.href = data.session.url;
        } else if (data.checkoutUrl) {
          window.location.href = data.checkoutUrl;
        } else {
          // Fallback: redirect to success page with session_id
          router.push(`/checkout/success?session_id=${data.sessionId || data.id}`);
        }
      } else {
        // Cash on delivery - create order directly via API route
        const response = await fetch("/api/orders/cash", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            shippingAddress,
            items: cart.map(item => ({
              productId: item.product._id,
              quantity: item.quantity,
            })),
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to create order");
        }

        toast.success("Order placed successfully!");
        router.push("/profile/orders");
        router.refresh();
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to process order");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <main className="store-page wrap checkout-page">
      <div className="breadcrumbs">
        <Link href="/">Home</Link>
        <ChevronRight size={14} />
        <Link href="/cart">Cart</Link>
        <ChevronRight size={14} />
        Checkout
      </div>
      <header className="checkout-heading">
        <span>
          <CreditCard size={24} />
        </span>
        <div>
          <h1>Complete Your Order</h1>
          <p>Review your items and complete your purchase</p>
        </div>
        <Link href="/cart">←&nbsp; Back to Cart</Link>
      </header>

      {!cart.length ? (
        <div className="empty-state">
          <h2>Your cart is empty</h2>
          <Link href="/products" className="button-primary">Shop now</Link>
        </div>
      ) : (
        <form className="checkout-layout" onSubmit={handleSubmit}>
          <div className="checkout-main">
            <section className="checkout-panel">
              <header className="checkout-panel-head">
                <h2>⌂&nbsp; Shipping Address</h2>
                <p>Where should we deliver your order?</p>
              </header>
              <div className="checkout-panel-body">
                <h3 className="checkout-subheading">▮&nbsp; Enter Delivery Details</h3>
                <div className="checkout-note">
                  <span>i</span>
                  <p>
                    <b>Delivery Information</b>
                    <small>Please ensure your address is accurate for smooth delivery</small>
                  </p>
                </div>
                <div className="checkout-fields">
                  <label className="wide-field">
                    City <em>*</em>
                    <input
                      required
                      placeholder="e.g. Cairo, Alexandria, Giza"
                      value={addressData.city}
                      onChange={(e) => setAddressData({ ...addressData, city: e.target.value })}
                    />
                  </label>
                  <label className="wide-field">
                    Street Address <em>*</em>
                    <textarea
                      required
                      placeholder="Street name, building number, floor, apartment..."
                      rows={2}
                      value={addressData.street}
                      onChange={(e) => setAddressData({ ...addressData, street: e.target.value })}
                    />
                  </label>
                  <label className="wide-field">
                    Phone Number <em>*</em>
                    <input
                      type="tel"
                      required
                      placeholder="01xxxxxxxxx"
                      value={addressData.phone}
                      onChange={(e) => setAddressData({ ...addressData, phone: e.target.value })}
                    />
                    <small className="field-hint">Egyptian numbers only</small>
                  </label>
                </div>
              </div>
            </section>

            <section className="checkout-panel">
              <header className="checkout-panel-head">
                <h2>▣&nbsp; Payment Method</h2>
                <p>Choose how you&apos;d like to pay</p>
              </header>
              <div className="checkout-panel-body payment-list">
                <label
                  className={`payment-option ${selectedPayment === "cash" ? "selected" : ""}`}
                  onClick={() => setSelectedPayment("cash")}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="cash"
                    checked={selectedPayment === "cash"}
                    onChange={() => setSelectedPayment("cash")}
                  />
                  <span className="payment-icon">
                    <CreditCard size={19} />
                  </span>
                  <span>
                    <b>Cash on Delivery</b>
                    <small>Pay when your order arrives at your doorstep</small>
                  </span>
                  <i className="payment-check">✓</i>
                </label>

                <label
                  className={`payment-option ${selectedPayment === "card" ? "selected" : ""}`}
                  onClick={() => setSelectedPayment("card")}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={selectedPayment === "card"}
                    onChange={() => setSelectedPayment("card")}
                  />
                  <span className="payment-icon">
                    <CreditCard size={19} />
                  </span>
                  <span>
                    <b>Pay Online</b>
                    <small>Secure payment with Credit/Debit Card</small>
                    <small className="card-brands">VISA&nbsp;● Mastercard&nbsp;● Meeza</small>
                  </span>
                  <i className="payment-radio" />
                </label>

                <div className="checkout-note security-note">
                  <span>
                    <ShieldCheck size={15} />
                  </span>
                  <p>
                    <b>Secure &amp; Encrypted</b>
                    <small>Your payment info is protected with 256-bit SSL encryption</small>
                  </p>
                </div>
              </div>
            </section>
          </div>

          <aside className="summary-card checkout-summary">
            <header className="checkout-summary-head">
              <h2>♙&nbsp; Order Summary</h2>
              <p>{cart.reduce((sum, line) => sum + line.quantity, 0)} items</p>
            </header>
            <div className="checkout-items">
              {cart.map(({ product, quantity }) => (
                <div className="checkout-item" key={product._id}>
                  <img src={product.imageCover} alt="" />
                  <span>
                    {product.title}
                    <small>{quantity} × {money(product.priceAfterDiscount || product.price)}</small>
                  </span>
                  <b>{money((product.priceAfterDiscount || product.price) * quantity)}</b>
                </div>
              ))}
            </div>
            <div>
              <span>Subtotal</span>
              <b>{money(total)}</b>
            </div>
            <div>
              <span>Shipping</span>
              <b className={shipping === 0 ? "free-shipping" : ""}>
                {shipping === 0 ? "FREE" : money(shipping)}
              </b>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <b>{money(grandTotal)}</b>
            </div>
            <button
              type="submit"
              disabled={isProcessing}
              className="button-primary full-button checkout-place-order"
            >
              {isProcessing ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Processing...
                </>
              ) : selectedPayment === "card" ? (
                <>
                  <CreditCard size={16} />
                  Pay {money(grandTotal)} Online
                </>
              ) : (
                <>
                  <CreditCard size={16} />
                  Place Order (Cash on Delivery)
                </>
              )}
            </button>
            <small className="checkout-perks">
              <ShieldCheck size={14} />
              Secure &nbsp;|&nbsp; 🚚 Fast Delivery &nbsp;|&nbsp; Easy Returns
            </small>
          </aside>
        </form>
      )}
    </main>
  );
}

export function OrdersPage({ userName = "Usama Mohamed" }: { userName?: string }) {
  const { orders } = useCommerce();
  const [expandedOrder, setExpandedOrder] = useState(orders[0]?.id || "");
  return <main className="store-page wrap orders-page"><div className="breadcrumbs"><Link href="/">Home</Link><ChevronRight size={14}/> My Orders</div><header className="orders-heading"><span><PackageCheck size={25}/></span><div><h1>My Orders</h1><p>Track and manage your {orders.length} orders</p></div><Link href="/products">▣&nbsp; Continue Shopping</Link></header>{orders.length ? <div className="orders-list">{orders.map((order) => { const expanded = expandedOrder === order.id; const firstItem = order.items[0]; const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0); return <article className={`reference-order ${expanded ? "expanded" : ""}`} key={order.id}><div className="reference-order-head">{firstItem && <div className="reference-order-thumb"><img src={firstItem.product.imageCover} alt=""/>{order.items.length > 1 && <b>+{order.items.length - 1}</b>}</div>}<div className="reference-order-info"><span className={`reference-status ${order.paymentMethod === "card" ? "shipped" : ""}`}>{order.paymentMethod === "card" ? "🚚 On the way" : "◷ Processing"}</span><b className="reference-order-number"># {order.id}</b><p><span><CalendarDays size={13}/>{new Date(order.createdAt).toLocaleDateString("en-US", { year:"numeric", month:"short", day:"numeric" })}</span><i>·</i><span>{itemCount} items</span><i>·</i><span><MapPin size={13}/> Delivery address</span></p><strong>{money(order.total)}</strong></div><span className={`reference-payment ${order.paymentMethod === "card" ? "card-payment" : "cash-payment"}`}><CreditCard size={16}/></span><button className={`order-expand ${expanded ? "active" : ""}`} onClick={() => setExpandedOrder(expanded ? "" : order.id)}>{expanded ? "Hide" : "Details"}<ChevronDown size={15}/></button></div>{expanded && <div className="reference-order-detail"><h2><PackageCheck size={16}/> Order Items</h2>{order.items.map(({product,quantity}) => <div className="reference-order-product" key={product._id}><img src={product.imageCover} alt=""/><span>{product.title}<small>{quantity} × {money(product.priceAfterDiscount || product.price)}</small></span><b>{money((product.priceAfterDiscount || product.price) * quantity)}</b></div>)}<div className="reference-order-lower"><section><h3><MapPin size={15}/> Delivery Address</h3><b>{userName}</b><p>Address details are added during checkout.</p></section><section className="reference-order-summary"><h3><span>◷</span> Order Summary</h3><p><span>Subtotal</span><b>{money(order.total)}</b></p><p><span>Shipping</span><b>Included</b></p><hr/><p><strong>Total</strong><strong>{money(order.total)}</strong></p></section></div></div>}</article>; })}</div> : <div className="orders-empty"><span><PackageCheck size={28}/></span><h2>No orders yet</h2><p>Once you place an order, you can follow its status here.</p><Link className="button-primary" href="/products">Explore products <ArrowRight size={17}/></Link></div>}</main>;
}

export function RecoveryPage({ step }: { step: "forgot" | "verify" | "reset" }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const passwordRules = [
    { label: "At least 8 characters", valid: newPassword.length >= 8 },
    { label: "One uppercase letter (A–Z)", valid: /[A-Z]/.test(newPassword) },
    { label: "One lowercase letter (a–z)", valid: /[a-z]/.test(newPassword) },
    { label: "One number (0–9)", valid: /\d/.test(newPassword) },
    { label: "One symbol (such as !@#$%)", valid: /[^A-Za-z0-9]/.test(newPassword) },
  ];
  const title = step === "forgot" ? "Forgot your password?" : step === "verify" ? "Verify your code" : "Create a new password";
  const description = step === "forgot" ? "Enter your email and we’ll send you a reset code." : step === "verify" ? "Enter the 6-digit code we sent to your email." : "Choose a strong password you haven’t used before.";
  const next = step === "forgot" ? "/verify-code" : step === "verify" ? "/reset-password" : "/login";
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    const data = new FormData(event.currentTarget);
    try {
      if (step === "forgot") {
        const email = String(data.get("email") || "");
        await accountApi.forgotPassword(email);
        sessionStorage.setItem("freshcart-reset-email", email);
        toast.success("A reset code has been sent to your email.");
      } else if (step === "verify") {
        await accountApi.verifyResetCode(String(data.get("resetCode") || ""));
        toast.success("Code verified. Choose a new password.");
      } else {
        const email = sessionStorage.getItem("freshcart-reset-email") || "";
        const password = String(data.get("password") || "");
        const confirmation = String(data.get("rePassword") || "");
        if (!email) throw new Error("Start with your email address to reset your password.");
        if (passwordRules.some((rule) => !rule.valid)) {
          throw new Error("Password must include 8 characters, uppercase and lowercase letters, a number, and a symbol.");
        }
        if (password !== confirmation) throw new Error("Passwords do not match.");
        await accountApi.resetPassword(email, password);
        sessionStorage.removeItem("freshcart-reset-email");
        toast.success("Password updated. You can sign in now.");
      }
      router.push(next);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "We could not complete this request.");
    } finally {
      setBusy(false);
    }
  }
  return <main className="auth-page"><div className="auth-art"><div className="auth-art-copy"><Link href="/" className="brand-mark"><span className="brand-icon">🛒</span>FreshCart</Link><h2>Good food.<br/>Good mood.</h2><p>Everything fresh, delivered with care.</p><img src={vegetablesImage.src} alt="Fresh vegetables"/></div></div><section className="auth-panel"><div className="auth-box"><span className="auth-step-icon"><Mail size={22}/></span><span className="green-kicker">ACCOUNT RECOVERY</span><h1>{title}</h1><p>{description}</p><form onSubmit={submit}>{step === "forgot" && <label>Email address<input name="email" type="email" required placeholder="you@example.com"/></label>}{step === "verify" && <label>Verification code<input name="resetCode" required inputMode="numeric" maxLength={6} placeholder="Enter 6-digit code"/></label>}{step === "reset" && <><label>New password<input name="password" type="password" required minLength={8} autoComplete="new-password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} placeholder="Create a strong password"/></label><ul className="mb-4 grid grid-cols-1 gap-1 text-xs sm:grid-cols-2" aria-label="Password requirements">{passwordRules.map((rule) => <li key={rule.label} className={rule.valid ? "text-green-600" : "text-gray-500"}>{rule.valid ? "✓" : "○"} {rule.label}</li>)}</ul><label>Confirm password<input name="rePassword" type="password" required minLength={8} autoComplete="new-password" placeholder="Repeat your new password"/></label></>}<button disabled={busy} className="button-primary full-button">{busy ? "Please wait…" : step === "forgot" ? "Send reset code" : step === "verify" ? "Verify code" : "Reset password"} {!busy && <ArrowRight size={17}/>}</button></form><Link className="auth-back" href="/login">← Back to sign in</Link></div></section></main>;
}
