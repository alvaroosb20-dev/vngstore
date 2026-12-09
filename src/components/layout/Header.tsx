"use client";

import Link from "next/link";
import { ChristmasBanner, Garland } from "@/components/ChristmasDecor";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/Logo";
import { useCart } from "@/components/cart/CartProvider";
import { BagIcon, CloseIcon, MenuIcon, SearchIcon, UserIcon } from "@/components/icons";

interface Props {
  categories: { slug: string; name: string; description?: string | null }[];
  loggedIn: boolean;
  isAdmin: boolean;
  festiveMessage?: string | null;
}

export function Header({ categories, loggedIn, isAdmin, festiveMessage }: Props) {
  const { count, openDrawer, ready } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const pathname = usePathname();
  const router = useRouter();
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Menú móvil: Inicio y las secciones, con su subtítulo (Novedades, Ofertas, Historia… están en el pie)
  const nav: { href: string; label: string; sub?: string | null }[] = categories.map((c) => ({
    href: `/tienda?categoria=${c.slug}`,
    label: c.name,
    sub: c.description,
  }));
  const mainNav = [
    { href: "/tienda", label: "Tienda" },
    { href: "/tienda?orden=new", label: "Novedades" },
    { href: "/#historia", label: "Nuestra historia" },
    { href: "/historia", label: "Lookbook" },
  ];

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const term = q.trim();
    router.push(term ? `/tienda?q=${encodeURIComponent(term)}` : "/tienda");
    setSearchOpen(false);
  }

  return (
    <>
      {festiveMessage ? (
        <ChristmasBanner message={festiveMessage} />
      ) : (
        <div className="bg-espresso py-2 text-center text-[11px] uppercase tracking-[0.25em] text-cream-100">
          Joyas de diseño propio en Plata de Ley 925
        </div>
      )}
      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${
          scrolled ? "border-b border-espresso/10 bg-cream-50/85 backdrop-blur-xl" : "bg-cream-50"
        }`}
      >
        <div className="container-x grid h-[68px] grid-cols-[1fr_auto_1fr] items-center sm:h-20">
          <div className="flex items-center gap-1">
            <button className="btn-ghost -ml-3 lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Abrir menú">
              <MenuIcon />
            </button>
            <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
              {mainNav.map((item) => (
                <Link key={item.href} href={item.href} className="link-underline text-[13px] tracking-wide text-espresso">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <Logo />

          <div className="flex items-center justify-end gap-0.5">
            <button className="btn-ghost px-2 sm:px-3" onClick={() => setSearchOpen((v) => !v)} aria-label="Buscar productos">
              <SearchIcon />
            </button>
            <Link href={loggedIn ? "/cuenta" : "/cuenta/login"} className="btn-ghost hidden sm:inline-flex" aria-label="Mi cuenta">
              <UserIcon />
            </Link>
            {isAdmin && (
              <Link href="/admin" className="mx-0.5 inline-flex items-center rounded-full bg-espresso px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-cream-50 sm:px-3 sm:text-xs">
                Admin
              </Link>
            )}
            <button className="btn-ghost relative -mr-2 px-2 sm:-mr-3 sm:px-3" onClick={openDrawer} aria-label={`Carrito, ${count} artículos`}>
              <BagIcon />
              {ready && count > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-copper px-1 text-[10px] font-semibold text-white animate-fade-in">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>

        {categories.length > 0 && (
          <nav className="hidden justify-center gap-9 border-t border-espresso/5 py-2.5 lg:flex" aria-label="Categorías">
            {categories.map((c) => (
              <Link key={c.slug} href={`/tienda?categoria=${c.slug}`} className="link-underline text-[12px] uppercase tracking-[0.2em] text-espresso-500 hover:text-espresso">
                {c.name}
              </Link>
            ))}
          </nav>
        )}

        {searchOpen && (
          <div className="border-t border-espresso/10 bg-cream-50 animate-fade-in">
            <form onSubmit={submitSearch} className="container-x flex items-center gap-3 py-4" role="search">
              <SearchIcon className="h-5 w-5 text-espresso-500" />
              <input
                ref={searchRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Buscar joyas, bolsos, camisetas…"
                className="w-full bg-transparent text-lg text-espresso placeholder:text-espresso-300 focus:outline-none"
                aria-label="Buscar"
                maxLength={80}
              />
              <button type="submit" className="btn-primary px-5 py-2">Buscar</button>
            </form>
          </div>
        )}
        {festiveMessage && <Garland className="absolute inset-x-0 top-full" />}
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menú">
          <div className="absolute inset-0 bg-ink/40 animate-fade-in" onClick={() => setMenuOpen(false)} />
          <div className="absolute inset-y-0 left-0 flex h-[100dvh] w-[86%] max-w-sm flex-col bg-cream-50 shadow-2xl animate-fade-in">
            <div className="flex shrink-0 items-center justify-between border-b border-espresso/10 px-6 py-4">
              <div onClick={() => setMenuOpen(false)}>
                <Logo size="sm" />
              </div>
              <button className="btn-ghost -mr-3" onClick={() => setMenuOpen(false)} aria-label="Cerrar menú">
                <CloseIcon />
              </button>
            </div>
            {/* Zona con scroll propio: se puede deslizar aunque el menú no quepa en pantalla */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] [-webkit-overflow-scrolling:touch]">
              <nav className="flex flex-col pt-2" aria-label="Móvil">
                <Link href="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 border-b border-espresso/10 pb-4 pt-1 font-serif text-[1.9rem] leading-tight text-espresso active:text-copper-600">
                  Inicio <MenuIcon className="h-6 w-6 text-espresso-500" />
                </Link>
                <ul className="pt-2">
                  {nav.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} onClick={() => setMenuOpen(false)} className="flex gap-3 border-b border-espresso/10 py-4 text-espresso active:text-copper-600">
                        <span aria-hidden className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-espresso" />
                        <span>
                          <span className="block text-[15px] font-medium uppercase tracking-[0.14em]">{item.label}</span>
                          {item.sub && <span className="mt-1 block font-serif text-[1.05rem] italic leading-snug text-espresso-500">{item.sub}</span>}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="flex flex-col gap-3 pt-8">
                <Link href={loggedIn ? "/cuenta" : "/cuenta/login"} onClick={() => setMenuOpen(false)} className="btn-outline">
                  <UserIcon /> {loggedIn ? "Mi cuenta" : "Iniciar sesión"}
                </Link>
                {isAdmin && (
                  <Link href="/admin" onClick={() => setMenuOpen(false)} className="btn-primary">
                    Panel de administración
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
