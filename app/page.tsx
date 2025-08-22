import { useState, useEffect } from "react";
import { ShoppingCart, Menu, X, ShieldCheck, Truck, Sparkles, Sun, Moon } from "lucide-react";

// Landing page inspired by kingssportswear.com aesthetic
// Drop into Next.js as app/page.tsx or pages/index.tsx
// TailwindCSS required. Replace mock data with your products/CMS.

/* =====================================
   Design Tokens (CSS Variables)
   ===================================== */
function DesignTokens() {
  return (
    <style>{`
      :root {
        --brand-50:#E6F9FF;
        --brand-100:#C0F0FF;
        --brand-200:#96E4FA;
        --brand-300:#66D4F2;
        --brand-400:#33C3EE;
        --brand-500:#00B2E3;
        --brand-600:#0096C2;
        --brand-700:#007A9F;
        --brand-800:#005F73;
        --brand-900:#003B47;
        --brand-500-rgb:0,178,227;

        /* Dark (default) */
        --bg:#0B0B0B;
        --bg-rgb:11,11,11;
        --card:#121212;
        --fg:#ffffff;
        --muted:rgba(255,255,255,.72);
        --border:rgba(255,255,255,.10);
        --muted-bg:rgba(255,255,255,.05);
      }
      [data-theme='light'] {
        --bg:#ffffff;
        --bg-rgb:255,255,255;
        --card:#f6f6f6;
        --fg:#0b0b0b;
        --muted:rgba(0,0,0,.65);
        --border:rgba(0,0,0,.12);
        --muted-bg:rgba(0,0,0,.06);
      }
    `}</style>
  );
}

/* =====================================
   Helpers + Tiny Runtime Tests
   ===================================== */
function getNextTheme(curr) {
  return curr === "dark" ? "light" : "dark";
}

if (typeof window !== "undefined") {
  // Dev sanity checks (won't throw, only console.assert)
  console.assert(getNextTheme("dark") === "light", "Theme toggle dark→light failed");
  console.assert(getNextTheme("light") === "dark", "Theme toggle light→dark failed");
}

/* =====================================
   Mock Data
   ===================================== */
const mockProducts = [
  {
    id: 1,
    name: "Jersey Basketball Pro",
    price: "$899 MXN",
    image:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1200&auto=format&fit=crop",
    tag: "Nuevo",
  },
  {
    id: 2,
    name: "Hoodie Team Classic",
    price: "$1,199 MXN",
    image:
      "https://images.unsplash.com/photo-1548883354-f0dfc0b24df0?q=80&w=1200&auto=format&fit=crop",
    tag: "Top Ventas",
  },
  {
    id: 3,
    name: "Shorts DryFit",
    price: "$749 MXN",
    image:
      "https://images.unsplash.com/photo-1520975922284-9d103e6c7c65?q=80&w=1200&auto=format&fit=crop",
    tag: "Edición Limitada",
  },
  {
    id: 4,
    name: "Baseball Jersey Premium",
    price: "$999 MXN",
    image:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1200&auto=format&fit=crop",
    tag: "Nuevo",
  },
];

/* =====================================
   Components
   ===================================== */
function ThemeToggle({ theme, onToggleTheme }) {
  return (
    <button
      aria-label="Cambiar tema"
      onClick={onToggleTheme}
      className="rounded-2xl border border-[var(--border)] p-2 text-[var(--fg)] hover:bg-[var(--muted-bg)]"
    >
      {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}

function Header({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[rgb(var(--bg-rgb)/0.8)] backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Left: Logo/Brand */}
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-[var(--brand-500)]" />
          <span className="text-lg font-bold tracking-wide text-[var(--fg)]">KINGS SPORTSWEAR</span>
        </div>
        {/* Center: Nav (desktop) */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-[var(--muted)] md:flex">
          <a href="#categorias" className="hover:text-[var(--fg)]">Categorías</a>
          <a href="#novedades" className="hover:text-[var(--fg)]">Novedades</a>
          <a href="#personaliza" className="hover:text-[var(--fg)]">Personaliza</a>
          <a href="#contacto" className="hover:text-[var(--fg)]">Contacto</a>
        </nav>
        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          <button className="hidden rounded-2xl border border-[var(--border)] px-3 py-2 text-sm font-semibold text-[var(--muted)] hover:bg-[var(--muted-bg)] md:block">Iniciar sesión</button>
          <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
          <button aria-label="Carrito" className="rounded-2xl border border-[var(--border)] p-2 text-[var(--fg)] hover:bg-[var(--muted-bg)]">
            <ShoppingCart className="h-5 w-5" />
          </button>
          <button className="rounded-2xl border border-[var(--border)] p-2 text-[var(--fg)] hover:bg-[var(--muted-bg)] md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-[var(--border)] bg-[var(--bg)] px-4 py-3 md:hidden">
          <nav className="grid gap-2 text-sm font-medium text-[var(--muted)]">
            <a href="#categorias" className="rounded-xl px-2 py-2 hover:bg-[var(--muted-bg)]">Categorías</a>
            <a href="#novedades" className="rounded-xl px-2 py-2 hover:bg-[var(--muted-bg)]">Novedades</a>
            <a href="#personaliza" className="rounded-xl px-2 py-2 hover:bg-[var(--muted-bg)]">Personaliza</a>
            <a href="#contacto" className="rounded-xl px-2 py-2 hover:bg-[var(--muted-bg)]">Contacto</a>
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[var(--bg)]">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(var(--brand-500-rgb),.15),transparent_40%),radial-gradient(circle_at_80%_20%,rgba(var(--brand-500-rgb),.12),transparent_45%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
        <div>
          <p className="mb-3 inline-block rounded-full border border-[rgba(var(--brand-500-rgb),0.30)] bg-[rgba(var(--brand-500-rgb),0.10)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--brand-300)]">Nueva colección</p>
          <h1 className="text-4xl font-extrabold leading-tight text-[var(--fg)] md:text-5xl">Eleva tu juego con <span className="text-[var(--brand-400)]">Kings Sportswear</span></h1>
          <p className="mt-4 max-w-xl text-base text-[var(--muted)]">Diseño de alto rendimiento, materiales premium y estilo contundente. Personaliza jerseys, pants y accesorios para tu equipo o compra nuestras líneas listas para llevar.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#novedades" className="rounded-2xl bg-[var(--brand-500)] px-5 py-3 text-sm font-semibold text-neutral-950 hover:bg-[var(--brand-400)]">Comprar ahora</a>
            <a href="#personaliza" className="rounded-2xl border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--fg)] hover:bg-[var(--muted-bg)]">Diseña tu uniforme</a>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-4 text-[var(--muted)]">
            <div className="flex items-center gap-2"><Truck className="h-5 w-5 text-[var(--brand-400)]" /><span>Entrega rápida</span></div>
            <div className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-[var(--brand-400)]" /><span>Calidad garantizada</span></div>
            <div className="flex items-center gap-2"><Sparkles className="h-5 w-5 text-[var(--brand-400)]" /><span>Sin mínimo de compra</span></div>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[4/5] w-full overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] shadow-2xl">
            <img alt="Hero mock" src="https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1200&auto=format&fit=crop" className="h-full w-full object-cover" />
          </div>
          <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-[var(--border)]" />
        </div>
      </div>
    </section>
  );
}

function CategoryCard({ title, image }) {
  return (
    <a href="#" className="group relative block overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)]">
      <img src={image} alt={title} className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
      <div className="absolute bottom-4 left-4">
        <span className="rounded-xl bg-[rgba(var(--brand-500-rgb),0.20)] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--brand-300)]">Colección</span>
        <h3 className="mt-2 text-2xl font-bold text-[var(--fg)]">{title}</h3>
      </div>
    </a>
  );
}

function ProductCard({ p }) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)]">
      <div className="relative">
        <img src={p.image} alt={p.name} className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-full bg-[var(--brand-500)] px-2.5 py-1 text-xs font-bold text-neutral-950">{p.tag}</span>
      </div>
      <div className="space-y-1 p-4">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-semibold text-[var(--fg)]">{p.name}</h4>
          <span className="text-sm font-bold text-[var(--brand-300)]">{p.price}</span>
        </div>
        <button className="mt-2 w-full rounded-2xl bg-[var(--muted-bg)] px-4 py-2 text-sm font-semibold text-[var(--fg)] transition hover:bg-[var(--brand-500)] hover:text-neutral-950">
          <span className="inline-flex items-center gap-2"><ShoppingCart className="h-4 w-4" /> Añadir al carrito</span>
        </button>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer id="contacto" className="border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <div className="mb-3 h-9 w-9 rounded-xl bg-[var(--brand-500)]" />
          <p className="max-w-xs text-sm text-[var(--muted)]">Únete a la comunidad que valora calidad, estilo y rendimiento.</p>
        </div>
        <div>
          <h5 className="mb-3 text-sm font-bold tracking-wide text-[var(--fg)]">Tienda</h5>
          <ul className="space-y-2 text-sm text-[var(--muted)]">
            <li><a href="#novedades" className="hover:text-[var(--fg)]">Novedades</a></li>
            <li><a href="#categorias" className="hover:text-[var(--fg)]">Categorías</a></li>
            <li><a href="#personaliza" className="hover:text-[var(--fg)]">Personaliza tu uniforme</a></li>
          </ul>
        </div>
        <div>
          <h5 className="mb-3 text-sm font-bold tracking-wide text-[var(--fg)]">Ayuda</h5>
          <ul className="space-y-2 text-sm text-[var(--muted)]">
            <li>Preguntas frecuentes</li>
            <li>Guías de tallas</li>
            <li>Envíos y devoluciones</li>
          </ul>
        </div>
        <div>
          <h5 className="mb-3 text-sm font-bold tracking-wide text-[var(--fg)]">Suscríbete</h5>
          <form className="flex gap-2">
            <input type="email" placeholder="Tu correo" className="w-full rounded-2xl border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--fg)] placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[var(--brand-500)]" />
            <button className="rounded-2xl bg-[var(--brand-500)] px-4 py-2 text-sm font-semibold text-neutral-950 hover:bg-[var(--brand-400)]">Enviar</button>
          </form>
        </div>
      </div>
      <div className="border-t border-[var(--border)] py-6 text-center text-xs text-[var(--muted)]">© {new Date().getFullYear()} Kings Sportswear. Todos los derechos reservados.</div>
    </footer>
  );
}

/* =====================================
   Page
   ===================================== */
export default function KingsStoreLanding() {
  const [theme, setTheme] = useState(() => (typeof window !== "undefined" && localStorage.getItem("theme")) || "dark");

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem("theme", theme);
    }
  }, [theme]);

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <DesignTokens />
      <Header theme={theme} onToggleTheme={() => setTheme(getNextTheme(theme))} />
      <Hero />

      {/* Categorías */}
      <section id="categorias" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-2xl font-extrabold">Explora por deporte</h2>
          <a href="#" className="text-sm font-semibold text-[var(--brand-300)] hover:text-[var(--brand-200)]">Ver todas</a>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <CategoryCard title="Basketball" image="https://images.unsplash.com/photo-1523419409543-a9b9e87e671c?q=80&w=1200&auto=format&fit=crop" />
          <CategoryCard title="Baseball" image="https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=1200&auto=format&fit=crop" />
          <CategoryCard title="Ciclismo" image="https://images.unsplash.com/photo-1517649281630-6a783ffb6bad?q=80&w=1200&auto=format&fit=crop" />
        </div>
      </section>

      {/* Novedades */}
      <section id="novedades" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-2xl font-extrabold">Novedades</h2>
          <a href="#" className="text-sm font-semibold text-[var(--brand-300)] hover:text-[var(--brand-200)]">Ver catálogo</a>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {mockProducts.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      {/* Personalización */}
      <section id="personaliza" className="border-y border-[var(--border)] bg-[var(--bg)]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold">¿Equipo listo para destacar?</h2>
            <p className="mt-3 text-[var(--muted)]">Ofrece <span className="text-[var(--brand-300)]">diseños ilimitados</span>, producción 
              <span className="text-[var(--brand-300)]">acelerada</span> y 
              <span className="text-[var(--brand-300)]">calidad garantizada</span>. Sube tu logo, elige colores y agrega nombres y números.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="#" className="rounded-2xl bg-[var(--brand-500)] px-5 py-3 text-sm font-semibold text-neutral-950 hover:bg-[var(--brand-400)]">Empezar</a>
              <a href="#" className="rounded-2xl border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--fg)] hover:bg-[var(--muted-bg)]">Cómo funciona</a>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-video w-full overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)]">
              <img alt="Personaliza" src="https://images.unsplash.com/photo-1542435503-956c469947f6?q=80&w=1200&auto=format&fit=crop" className="h-full w-full object-cover" />
            </div>
            <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-[var(--border)]" />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
