"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Filter,
  Heart,
  Menu,
  PackageCheck,
  RefreshCcw,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
  Star,
  Truck,
  UserRound,
  Wallet
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { addToCart, toggleWishlist, toggleWallet, type RootState } from "@/store/store";

const products = [
  {
    name: "Linen Modular Sofa",
    category: "Home",
    price: "$860",
    rating: 4.9,
    stock: "24 in stock",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Ceramic Smart Lamp",
    category: "Living",
    price: "$129",
    rating: 4.8,
    stock: "Low stock",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Leather Travel Set",
    category: "Lifestyle",
    price: "$240",
    rating: 4.7,
    stock: "42 in stock",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80"
  }
];

const categories = ["Furniture", "Fashion", "Electronics", "Wellness", "Collectibles"];
const adminStats = [
  { icon: Boxes, value: "482", label: "Products" },
  { icon: Clock3, value: "36", label: "Pending" },
  { icon: UserRound, value: "2.4k", label: "Buyers" }
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 }
};

export default function Home() {
  const dispatch = useDispatch();
  const commerce = useSelector((state: RootState) => state.commerce);

  return (
    <main className="min-h-screen overflow-hidden">
      <nav className="sticky top-0 z-50 border-b border-white/20 bg-primary/95 text-primary-foreground backdrop-blur">
        <div className="container-pad flex h-20 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-md bg-secondary text-primary">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-bold tracking-normal">NexaMart</p>
              <p className="text-xs text-primary-foreground/70">Decentralized Commerce</p>
            </div>
          </div>
          <div className="hidden items-center gap-7 text-sm font-medium text-primary-foreground/80 lg:flex">
            <a href="#products" className="hover:text-secondary">Products</a>
            <a href="#categories" className="hover:text-secondary">Categories</a>
            <a href="#tracking" className="hover:text-secondary">Tracking</a>
            <a href="#admin" className="hover:text-secondary">Admin</a>
            <a href="#contact" className="hover:text-secondary">Contact</a>
          </div>
          <div className="hidden flex-1 justify-center px-4 md:flex">
            <div className="flex h-11 w-full max-w-sm items-center gap-2 rounded-md bg-white/10 px-3 ring-1 ring-white/15">
              <Search className="h-4 w-4 text-secondary" />
              <input
                aria-label="Search products"
                placeholder="Search products, categories, sellers"
                className="w-full bg-transparent text-sm outline-none placeholder:text-primary-foreground/55"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" onClick={() => dispatch(toggleWallet())}>
              <Wallet className="h-4 w-4" />
              <span className="hidden sm:inline">{commerce.walletConnected ? "0x8F...29A" : "Connect"}</span>
            </Button>
            <Button variant="ghost" size="icon" className="relative text-primary-foreground hover:bg-white/10">
              <Heart className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-secondary px-1 text-xs text-primary">
                {commerce.wishlistItems}
              </span>
            </Button>
            <Button variant="ghost" size="icon" className="relative text-primary-foreground hover:bg-white/10">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-xs text-white">
                {commerce.cartItems}
              </span>
            </Button>
            <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-white/10 lg:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </nav>

      <section className="relative bg-primary text-primary-foreground">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1800&q=80"
            alt="Premium ecommerce packaging and devices"
            fill
            priority
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-primary/70" />
        </div>
        <div className="container-pad relative grid min-h-[680px] items-center gap-10 py-16 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div initial="hidden" animate="show" variants={fadeUp} transition={{ duration: 0.55 }} className="max-w-2xl">
            <Badge className="border-white/15 bg-white/10 text-secondary">
              <Sparkles className="mr-2 h-3.5 w-3.5" />
              Buyer storefront, admin inventory, wallet checkout
            </Badge>
            <h1 className="mt-7 text-4xl font-bold leading-tight tracking-normal sm:text-5xl lg:text-6xl">
              Classy decentralized shopping for products you can trust.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-primary-foreground/78 sm:text-lg">
              Browse curated goods, pay with a wallet, track delivery, request returns, and let sellers manage stock from one polished marketplace.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button variant="secondary" className="h-12">
                Shop collection <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" className="h-12 border-white/25 bg-white/5 text-primary-foreground hover:bg-white/10">
                View admin panel
              </Button>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
              {["12k+ orders", "860 sellers", "99.2% tracked"].map((item) => (
                <div key={item} className="rounded-md border border-white/14 bg-white/8 p-4">
                  <p className="text-lg font-bold text-secondary">{item.split(" ")[0]}</p>
                  <p className="text-xs text-primary-foreground/65">{item.substring(item.indexOf(" ") + 1)}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="hidden lg:block"
          >
            <div className="rounded-lg border border-white/15 bg-secondary p-3 text-primary shadow-soft">
              <div className="relative aspect-[4/3] overflow-hidden rounded-md">
                <Image
                  src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1100&q=80"
                  alt="Featured marketplace products"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-3 gap-3 pt-3">
                <div className="rounded-md bg-white p-3">
                  <Truck className="h-5 w-5 text-accent" />
                  <p className="mt-2 text-xs font-semibold">Same-day delivery</p>
                </div>
                <div className="rounded-md bg-white p-3">
                  <RefreshCcw className="h-5 w-5 text-red-600" />
                  <p className="mt-2 text-xs font-semibold">Simple returns</p>
                </div>
                <div className="rounded-md bg-white p-3">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  <p className="mt-2 text-xs font-semibold">Escrow ready</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="categories" className="border-b border-border bg-secondary/70 py-8">
        <div className="container-pad flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button key={category} variant="outline" size="sm" className="bg-white">
                {category}
              </Button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="bg-white">
              <Filter className="h-4 w-4" /> Category
            </Button>
            <Button variant="outline" size="sm" className="bg-white">
              <SlidersHorizontal className="h-4 w-4" /> Price
            </Button>
          </div>
        </div>
      </section>

      <section id="products" className="container-pad py-20">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Badge>Product carousel</Badge>
            <h2 className="mt-3 text-3xl font-bold tracking-normal text-primary">Featured marketplace picks</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">Product images, pricing, stock, reviews, cart, wishlist, and relevant product discovery are ready for the storefront flow.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" aria-label="Previous product">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" aria-label="Next product">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <motion.article
              key={product.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="overflow-hidden rounded-lg border border-border bg-card shadow-sm"
            >
              <div className="relative aspect-[4/3]">
                <Image src={product.image} alt={product.name} fill className="object-cover" />
                <button
                  aria-label="Add to wishlist"
                  onClick={() => dispatch(toggleWishlist())}
                  className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-md bg-white text-primary shadow-sm"
                >
                  <Heart className="h-5 w-5" />
                </button>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <Badge className="bg-muted">{product.category}</Badge>
                  <span className="flex items-center gap-1 text-sm font-semibold text-primary">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {product.rating}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold tracking-normal">{product.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">Verified seller, on-chain receipt, delivery options at checkout.</p>
                <div className="mt-5 flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-primary">{product.price}</p>
                    <p className="text-xs text-muted-foreground">{product.stock}</p>
                  </div>
                  <Button onClick={() => dispatch(addToCart(1))}>
                    <ShoppingCart className="h-4 w-4" /> Add
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="tracking" className="bg-primary py-20 text-primary-foreground">
        <div className="container-pad grid gap-8 lg:grid-cols-3">
          {[
            { icon: PackageCheck, title: "Delivery tracking", text: "Track packing, courier pickup, out-for-delivery, and completed status." },
            { icon: RefreshCcw, title: "Product returns", text: "Return requests include reason, item condition, refund status, and admin approval." },
            { icon: Wallet, title: "Wallet checkout", text: "Wallet state is built into the interface for decentralized payment flows." }
          ].map((item) => (
            <div key={item.title} className="rounded-lg border border-white/15 bg-white/8 p-6">
              <item.icon className="h-7 w-7 text-secondary" />
              <h3 className="mt-5 text-xl font-bold tracking-normal">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-primary-foreground/70">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="admin" className="container-pad grid gap-10 py-20 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <Badge>Admin panel</Badge>
          <h2 className="mt-3 text-3xl font-bold tracking-normal text-primary">Inventory, stock, orders, and buyers in one calm dashboard.</h2>
          <p className="mt-4 text-muted-foreground">
            The homepage previews the admin workflow so sellers can see stock updates, delivery options, order volume, and return requests before entering the full panel.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              ["Stock update", "128 active SKUs"],
              ["Quantity control", "Cart-safe updates"],
              ["Buyer review", "4.8 average rating"],
              ["Delivery option", "Express, standard, pickup"]
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-border bg-white p-4">
                <p className="text-sm font-semibold text-primary">{label}</p>
                <p className="mt-1 text-sm text-muted-foreground">{value}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-border bg-white p-5 shadow-soft">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div>
              <p className="font-bold text-primary">Seller overview</p>
              <p className="text-sm text-muted-foreground">Live marketplace health</p>
            </div>
            <Button variant="secondary" size="sm">
              <BarChart3 className="h-4 w-4" /> Report
            </Button>
          </div>
          <div className="grid gap-3 py-5 sm:grid-cols-3">
            {adminStats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="rounded-md bg-muted p-4">
                <Icon className="h-5 w-5 text-accent" />
                <p className="mt-3 text-2xl font-bold text-primary">{value}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
          <div className="space-y-3">
            {["Order #8294 shipped", "Return #120 awaiting approval", "Lamp inventory updated"].map((row) => (
              <div key={row} className="flex items-center justify-between rounded-md border border-border p-3 text-sm">
                <span>{row}</span>
                <Badge className="bg-secondary">Synced</Badge>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-pad grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <Badge>Reviews</Badge>
            <h2 className="mt-3 text-3xl font-bold tracking-normal text-primary">Loved by careful buyers.</h2>
          </div>
          {[
            ["A clean checkout with wallet proof and delivery updates made the purchase feel transparent.", "Maya R."],
            ["The product details and related items are beautifully organized. It feels premium without being loud.", "Daniel K."]
          ].map(([quote, name]) => (
            <div key={name} className="rounded-lg border border-border bg-background p-6">
              <div className="flex gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 leading-7 text-foreground/80">{quote}</p>
              <p className="mt-5 font-bold text-primary">{name}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="container-pad py-20">
        <div className="grid gap-8 rounded-lg bg-secondary p-6 md:p-10 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <Badge className="bg-white">About NexaMart</Badge>
            <h2 className="mt-4 text-3xl font-bold tracking-normal text-primary">A complete ecommerce front door for decentralized retail.</h2>
            <p className="mt-4 max-w-2xl leading-7 text-primary/70">
              Built for buyers and admins with product discovery, details, reviews, carousel browsing, cart, wishlist, filtering, delivery, returns, and wallet-first checkout.
            </p>
          </div>
          <div className="rounded-lg bg-white p-5">
            <p className="font-bold text-primary">Contact marketplace support</p>
            <div className="mt-4 flex flex-col gap-3">
              <input className="h-11 rounded-md border border-border px-3 outline-none focus:ring-2 focus:ring-primary" placeholder="Email address" />
              <textarea className="min-h-24 rounded-md border border-border p-3 outline-none focus:ring-2 focus:ring-primary" placeholder="How can we help?" />
              <Button>Send message</Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-primary py-10 text-primary-foreground">
        <div className="container-pad flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-lg font-bold">NexaMart</p>
            <p className="text-sm text-primary-foreground/65">Classy decentralized ecommerce for modern buyers and sellers.</p>
          </div>
          <div className="flex flex-wrap gap-5 text-sm text-primary-foreground/75">
            <a href="#products">Products</a>
            <a href="#admin">Admin</a>
            <a href="#tracking">Tracking</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
