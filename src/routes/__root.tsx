import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  Link,
  useNavigate,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

import { useStore } from "@/lib/store";
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  Plus,
  Minus,
  Trash2,
  ChevronRight,
  Instagram,
  Facebook,
  Phone,
  Mail,
  Check,
  TrendingUp,
  Star,
  Percent,
  ChevronDown,
  ChevronUp,
  Gift,
  ChevronLeft,
  Package,
} from "lucide-react";
import { Toaster, toast } from "sonner";
import { mockProducts } from "@/lib/data";

import logoHorizontal from "@/assets/logo-horizontal-transparent.png";
import logoStacked from "@/assets/logo-stacked.jpeg";
import logoMark from "@/assets/logo-mark-transparent.png";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Shaaha Collectives — Luxury Jewellery | Earrings, Rings & Necklace Sets" },
      {
        name: "description",
        content:
          "Explore Shaaha Collectives. Shop India's finest handcrafted artificial jewellery online. Free shipping on orders over $250. Boutiques in Jaipur & Mumbai.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Lato:wght@300;400;700&family=Poppins:wght@300;400;500;600&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: logoMark, type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

const BrandLogoStacked = ({ className = "" }: { className?: string }) => (
  <div className={`flex flex-col items-center gap-3 ${className} select-none`}>
    {/* Exact SA Icon from assets */}
    <img src={logoMark} alt="SA Icon" className="w-[90px] h-[90px] object-contain" />

    {/* Text */}
    <div className="flex flex-col items-center justify-center shrink-0 mt-2">
      <span className="font-serif text-[28px] tracking-[0.3em] text-[var(--rose-gold)] leading-none mb-3 ml-2">
        SHAAHA
      </span>
      <div className="flex items-center w-full px-1">
        <div className="h-[1.5px] bg-[var(--rose-gold)] w-8"></div>
        <span className="font-sans text-[7px] font-bold tracking-[0.45em] text-[var(--rose-gold)] mx-3 uppercase ml-4">
          COLLECTIVES
        </span>
        <div className="h-[1.5px] bg-[var(--rose-gold)] w-8"></div>
      </div>
    </div>
  </div>
);

const BrandLogoHorizontal = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center ${className} select-none`}>
    {/* Full exact logo from assets */}
    <img
      src={logoHorizontal}
      alt="Shaaha Collectives"
      className="w-[200px] sm:w-[240px] lg:w-[280px] h-auto object-contain"
    />
  </div>
);

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function GlobalLayout({ children }: { children: ReactNode }) {
  const store = useStore();
  const navigate = useNavigate();

  const [phoneNo, setPhoneNo] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showOtpField, setShowOtpField] = useState(false);
  const [otpVal, setOtpVal] = useState("");
  
  const [cooldown, setCooldown] = useState(0);
  const [isAuthLoading, setIsAuthLoading] = useState(false);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => {
      setCooldown((prev) => prev - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  useEffect(() => {
    if (!store.loginOpen) {
      setShowOtpField(false);
      setOtpVal("");
    }
  }, [store.loginOpen]);
  const [notifyConsent, setNotifyConsent] = useState(true);
  const [rulesAccepted, setRulesAccepted] = useState(true);
  const [summaryExpanded, setSummaryExpanded] = useState(true);

  // Address form state
  const [addressType, setAddressType] = useState<"Home" | "Work">("Home");
  const [addressPincode, setAddressPincode] = useState("572141");
  const [addressCity, setAddressCity] = useState("TUMAKURU");
  const [addressState, setAddressState] = useState("KARNATAKA");
  const [addressFlat, setAddressFlat] = useState("");
  const [addressArea, setAddressArea] = useState("");
  const [addressName, setAddressName] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<
    "Paytm" | "Google Pay" | "PhonePe" | "Cash on Delivery"
  >("Google Pay");
  const [addressEmail, setAddressEmail] = useState("");

  useEffect(() => {
    if (store.isLoggedIn) {
      if (store.loggedInPhone && store.loggedInPhone.includes("@")) {
        setAddressEmail(store.loggedInPhone);
      }
    } else {
      setAddressEmail("");
    }
  }, [store.isLoggedIn, store.loggedInPhone]);
  // Mobile Footer Accordion State
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileQuickLinksOpen, setMobileQuickLinksOpen] = useState(false);
  const [mobileSignUpOpen, setMobileSignUpOpen] = useState(false);
  const [mobileContactOpen, setMobileContactOpen] = useState(false);

  const cartSubtotal = store.cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const discountAmount = cartSubtotal * store.appliedDiscount;
  const giftWrapFee = store.giftWrap ? 99 : 0;
  const cartTotal = cartSubtotal - discountAmount + giftWrapFee;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    navigate({ to: "/collections", search: { search: searchQuery.trim() } });
    (document.activeElement as HTMLInputElement)?.blur();
  };

  const handleCheckout = () => {
    if (store.cart.length === 0) return;
    store.setCartOpen(false);
    if (store.isLoggedIn) {
      store.setAddressOpen(true);
    } else {
      store.setIntentToCheckout(true);
      store.setLoginOpen(true);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rulesAccepted) {
      toast.error("You must accept all rules & conditions.");
      return;
    }
    if (phoneNo.replace(/\D/g, "").length !== 10) {
      toast.error("Enter a valid 10-digit mobile number.");
      return;
    }
    
    setIsAuthLoading(true);

    try {
      if (!showOtpField) {
        const res = await fetch("/api/auth/send-otp", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ phone: phoneNo })
        });

        const data = await res.json();
        if (res.ok && data.success) {
          setShowOtpField(true);
          setCooldown(30);
          toast.success(data.message || "OTP code sent successfully!");
        } else {
          toast.error(data.message || "Failed to send OTP. Please try again.");
        }
      } else {
        const res = await fetch("/api/auth/verify-otp", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ phone: phoneNo, otp: otpVal })
        });

        const data = await res.json();
        if (res.ok && data.success) {
          await store.login(phoneNo);
          setShowOtpField(false);
          setOtpVal("");
          toast.success("Logged in successfully!");

          if (store.intentToCheckout) {
            store.setIntentToCheckout(false);
            store.setAddressOpen(true);
          }
        } else {
          toast.error(data.message || "Invalid OTP code. Please try again.");
        }
      }
    } catch (err: any) {
      toast.error(err.message || "Network error. Please check your internet connection.");
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (cooldown > 0) return;
    setIsAuthLoading(true);
    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ phone: phoneNo })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setCooldown(30);
        toast.success(data.message || "OTP code resent successfully!");
      } else {
        toast.error(data.message || "Failed to resend OTP.");
      }
    } catch (err: any) {
      toast.error("Network error. Please try again.");
    } finally {
      setIsAuthLoading(false);
    }
  };

  useEffect(() => {
    store.fetchProducts();
  }, []);

  const [showPromoModal, setShowPromoModal] = useState(false);

  useEffect(() => {
    const isAdmin = window.location.pathname.startsWith("/admin");
    if (isAdmin) return;

    const hasSeen = sessionStorage.getItem("hasSeenPromo");
    if (!hasSeen) {
      const timer = setTimeout(() => {
        setShowPromoModal(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleGrabNow = () => {
    setShowPromoModal(false);
    sessionStorage.setItem("hasSeenPromo", "true");
    store.applyPromo("NEWLAUNC");
    toast.success("Coupon 'NEWLAUNC' applied! 30% discount is active.");
    navigate({ to: "/collections" });
  };

  const handleClosePromo = () => {
    setShowPromoModal(false);
    sessionStorage.setItem("hasSeenPromo", "true");
  };

  const router = useRouter();
  const isAdminRoute = router.state.location.pathname.startsWith("/admin");

  if (isAdminRoute) {
    return (
      <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--rose-gold)]/30 font-sans relative overflow-x-hidden">
        <Toaster position="top-right" richColors />
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--rose-gold)]/30 font-sans relative overflow-x-hidden">
      <Toaster position="top-right" richColors />

      {/* Floating WhatsApp Help Widget */}
      <a
        href="https://wa.me/916364039168"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group flex items-center gap-2"
        title="Chat on WhatsApp"
      >
        <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out text-xs font-bold font-button tracking-wider uppercase">
          WhatsApp
        </span>
      </a>

      {/* Announcement Bar */}
      <div className="bg-[var(--rose-gold)] text-white text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-bold py-2.5 text-center flex items-center justify-center gap-2 relative z-50">
        <Star size={12} className="fill-white" />
        <span>FLAT 30% OFF ON ALL EXCLUSIVE JEWELLERY</span>
        <Star size={12} className="fill-white" />
      </div>

      {/* Header (Template Style) */}
      <header className="sticky top-0 z-40 bg-white w-full shadow-sm">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 h-24 sm:h-[7.5rem] flex items-center justify-between">
          {/* Left: Logo */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => store.setSidebarOpen(true)}
              className="p-1 relative lg:hidden text-[var(--brown)]"
            >
              <Menu size={22} />
            </button>
            <Link to="/" className="flex items-center gap-2 mr-0 sm:mr-6 lg:mr-16">
              <BrandLogoHorizontal className="scale-90 sm:scale-[1.1] lg:scale-[1.25] origin-left" />
            </Link>
          </div>

          {/* Middle: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-3 xl:gap-5 text-[11px] xl:text-[12px] font-sans font-bold text-[var(--brown)] relative">
            <Link
              to="/"
              className="hover:text-[var(--rose-gold)] transition-colors pb-1 border-b-2 border-transparent hover:border-[var(--rose-gold)] whitespace-nowrap"
            >
              New Arrivals
            </Link>
            <Link
              to="/collections"
              className="hover:text-[var(--rose-gold)] transition-colors pb-1 border-b-2 border-transparent hover:border-[var(--rose-gold)] whitespace-nowrap"
            >
              Bestsellers!
            </Link>
            <Link
              to="/collections"
              className="hover:text-[var(--rose-gold)] transition-colors pb-1 border-b-2 border-transparent hover:border-[var(--rose-gold)] whitespace-nowrap"
            >
              Shop Jewellery
            </Link>

            {/* Collections - Mega Menu */}
            <div className="group">
              <Link
                to="/collections"
                className="hover:text-[var(--rose-gold)] transition-colors pb-1 border-b-2 border-transparent group-hover:border-[var(--rose-gold)] flex items-center gap-1 whitespace-nowrap"
              >
                Collections
              </Link>

              <div className="absolute top-[100%] left-1/2 -translate-x-1/2 w-[900px] bg-white shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 border-t border-gray-100 cursor-default">
                <div className="p-8 grid grid-cols-5 gap-8 text-left">
                  {/* Column 1 */}
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-[10px] text-[var(--rose-gold)] mb-3">BROOCHES</h4>
                      <h4 className="text-[10px] text-[var(--rose-gold)]">GINNI BOXES</h4>
                    </div>
                    <div>
                      <h4 className="text-[10px] text-[var(--rose-gold)] mb-3">MAANGTIKKA</h4>
                      <ul className="space-y-2 text-[var(--brown)]/80 text-[11px] font-medium font-sans capitalize tracking-normal">
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Indian
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Diamond
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Hair Accessories
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Column 2 */}
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-[10px] text-[var(--rose-gold)] mb-3">EARRINGS</h4>
                      <ul className="space-y-2 text-[var(--brown)]/80 text-[11px] font-medium font-sans capitalize tracking-normal">
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Indian
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Diamond
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Tribal
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Earcuffs
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Western & Party Wear
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[10px] text-[var(--rose-gold)] mb-3">MANGALSUTRA</h4>
                      <ul className="space-y-2 text-[var(--brown)]/80 text-[11px] font-medium font-sans capitalize tracking-normal">
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Bracelets
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Necklaces
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <h4 className="text-[10px] text-[var(--rose-gold)]">EARCHAINS</h4>
                  </div>

                  {/* Column 3 */}
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-[10px] text-[var(--rose-gold)] mb-3">JEWELLERY SETS</h4>
                      <ul className="space-y-2 text-[var(--brown)]/80 text-[11px] font-medium font-sans capitalize tracking-normal">
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Diamond
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Indian
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[10px] text-[var(--rose-gold)] mb-3">NECKLACE</h4>
                      <ul className="space-y-2 text-[var(--brown)]/80 text-[11px] font-medium font-sans capitalize tracking-normal">
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Diamond
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Indian
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Contemporary
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[10px] text-[var(--rose-gold)] mb-3">HAND HARNESS</h4>
                      <ul className="space-y-2 text-[var(--brown)]/80 text-[11px] font-medium font-sans capitalize tracking-normal">
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Indian
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Diamond
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Column 4 */}
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-[10px] text-[var(--rose-gold)] mb-3">BRACELET/BANGLES</h4>
                      <ul className="space-y-2 text-[var(--brown)]/80 text-[11px] font-medium font-sans capitalize tracking-normal">
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Diamond
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Indian
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Contemporary
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            CNC Bangles
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[10px] text-[var(--rose-gold)] mb-3">NOSE RINGS</h4>
                      <ul className="space-y-2 text-[var(--brown)]/80 text-[11px] font-medium font-sans capitalize tracking-normal">
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Indian
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Diamond
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <h4 className="text-[10px] text-[var(--rose-gold)]">HAIR ACCESSORIES</h4>
                  </div>

                  {/* Column 5 */}
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-[10px] text-[var(--rose-gold)] mb-3">RINGS</h4>
                      <ul className="space-y-2 text-[var(--brown)]/80 text-[11px] font-medium font-sans capitalize tracking-normal">
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Diamond
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Indian
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Contemporary
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[10px] text-[var(--rose-gold)] mb-3">PENDANT SET</h4>
                      <ul className="space-y-2 text-[var(--brown)]/80 text-[11px] font-medium font-sans capitalize tracking-normal">
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Diamond
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/collections"
                            className="hover:text-[var(--rose-gold)] transition-colors"
                          >
                            Indian
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Link
              to="/collections"
              className="hover:text-[var(--rose-gold)] transition-colors pb-1 border-b-2 border-transparent hover:border-[var(--rose-gold)] whitespace-nowrap"
            >
              Exclusive Sale
            </Link>
            <Link
              to="/collections"
              className="hover:text-[var(--rose-gold)] transition-colors pb-1 border-b-2 border-transparent hover:border-[var(--rose-gold)] whitespace-nowrap"
            >
              Gift Card
            </Link>
            <Link
              to="/about"
              className="hover:text-[var(--rose-gold)] transition-colors pb-1 border-b-2 border-transparent hover:border-[var(--rose-gold)] whitespace-nowrap"
            >
              About Us
            </Link>
          </nav>

          {/* Right: Actions & Button */}
          <div className="flex items-center justify-end gap-3 sm:gap-4 text-[var(--brown)]">
            {/* Search Input with Mega Dropdown */}
            <div className="relative block group z-50">
              <form onSubmit={handleSearchSubmit} className="relative">
                <Search
                  size={16}
                  className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 text-[var(--brown)]/60"
                />
                <input
                  type="text"
                  placeholder="Search For Jewellery..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-32 sm:w-48 lg:w-36 xl:w-48 border border-[var(--rose-gold)] rounded-md py-1.5 pl-7 sm:pl-9 pr-2 sm:pr-4 text-[10px] sm:text-[11px] focus:outline-none focus:ring-1 focus:ring-[var(--rose-gold)] text-[var(--brown)] placeholder:text-[var(--brown)]/50 bg-transparent"
                />
              </form>

              {/* Search Dropdown Panel */}
              <div className="absolute top-[100%] right-[-50px] sm:right-0 w-[90vw] sm:w-[550px] max-w-[550px] bg-white shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible focus-within:opacity-100 focus-within:visible transition-all duration-300 mt-2 border border-gray-100 rounded-lg p-4 sm:p-6 text-left cursor-default z-[60]">
                {!searchQuery.trim() ? (
                  <>
                    {/* Popular Choices */}
                    <div className="mb-6">
                      <h4 className="flex items-center gap-2 text-[var(--brown)] font-sans text-sm mb-4">
                        <TrendingUp size={16} className="text-[var(--rose-gold)]" /> Popular Choices
                      </h4>
                      <div className="flex flex-wrap gap-2.5">
                        {[
                          "Exclusive Sale",
                          "Necklace Sets",
                          "Rings",
                          "Recently Added",
                          "Pendant Sets",
                        ].map((tag) => (
                          <Link
                            key={tag}
                            to="/collections"
                            search={{
                              search:
                                tag === "Recently Added" || tag === "Exclusive Sale"
                                  ? undefined
                                  : tag,
                            }}
                            onClick={() => setSearchQuery("")}
                            className="border border-[var(--rose-gold)] text-[var(--brown)] hover:bg-[var(--rose-gold)] hover:text-white px-4 py-1.5 rounded-full text-[11px] transition-colors"
                          >
                            {tag}
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Recommended For You */}
                    <div>
                      <h4 className="flex items-center gap-2 text-[var(--brown)] font-sans text-sm mb-4">
                        <Star size={16} className="text-[var(--rose-gold)]" /> Recommended For You
                      </h4>
                      <div className="grid grid-cols-3 gap-5">
                        {store.products.slice(0, 3).map((p) => (
                          <Link
                            key={p.id}
                            to={`/product/${p.id}`}
                            onClick={() => setSearchQuery("")}
                            className="group/item block"
                          >
                            <div className="aspect-[4/5] rounded-md overflow-hidden bg-[var(--cream)] mb-2.5">
                              <img
                                src={p.img}
                                alt={p.name}
                                className="w-full h-full object-cover group-hover/item:scale-105 transition-transform duration-500"
                              />
                            </div>
                            <p className="text-[10px] text-center text-[var(--brown)] leading-tight group-hover/item:text-[var(--rose-gold)] transition-colors line-clamp-2">
                              {p.name}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <div>
                    <h4 className="flex items-center gap-2 text-[var(--brown)] font-sans text-sm mb-4">
                      <Search size={16} className="text-[var(--rose-gold)]" /> Search Results
                    </h4>
                    <div className="grid grid-cols-3 gap-5 max-h-[300px] overflow-y-auto">
                      {store.products
                        .filter(
                          (p) =>
                            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.category.toLowerCase().includes(searchQuery.toLowerCase()),
                        )
                        .slice(0, 6)
                        .map((p) => (
                          <Link
                            key={p.id}
                            to={`/product/${p.id}`}
                            onClick={() => setSearchQuery("")}
                            className="group/item block"
                          >
                            <div className="aspect-[4/5] rounded-md overflow-hidden bg-[var(--cream)] mb-2.5">
                              <img
                                src={p.img}
                                alt={p.name}
                                className="w-full h-full object-cover group-hover/item:scale-105 transition-transform duration-500"
                              />
                            </div>
                            <p className="text-[10px] text-center text-[var(--brown)] leading-tight group-hover/item:text-[var(--rose-gold)] transition-colors line-clamp-2">
                              {p.name}
                            </p>
                            <p className="text-[9px] text-center font-bold text-[var(--rose-gold)] mt-1">
                              ₹{p.price}
                            </p>
                          </Link>
                        ))}
                      {store.products.filter(
                        (p) =>
                          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.category.toLowerCase().includes(searchQuery.toLowerCase()),
                      ).length === 0 && (
                        <div className="col-span-3 text-center py-8 text-foreground/50 text-xs">
                          No matching products found.
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={() => store.setWishlistOpen(true)}
              className="p-1.5 relative hover:text-[var(--rose-gold)] transition-colors"
            >
              <Heart
                size={18}
                className={
                  store.wishlist.length > 0 ? "fill-[var(--rose-gold)] text-[var(--rose-gold)]" : ""
                }
              />
            </button>
            <button
              onClick={() => store.setCartOpen(true)}
              className="p-1.5 relative hover:text-[var(--rose-gold)] transition-colors"
            >
              <ShoppingBag size={18} />
              {store.cart.length > 0 && (
                <span className="absolute -top-1 -right-1.5 bg-[var(--rose-gold)] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {store.cart.reduce((a, c) => a + c.quantity, 0)}
                </span>
              )}
            </button>
            {store.isLoggedIn ? (
              <div className="flex items-center gap-4 ml-2">
                <Link
                  to="/orders"
                  className="hidden lg:flex items-center gap-1.5 bg-[var(--brown)] hover:bg-[var(--rose-gold)] text-white px-5 py-2.5 text-[10px] uppercase tracking-widest font-bold transition-colors"
                >
                  MY ORDERS <Package size={12} className="text-white" />
                </Link>
                <button
                  onClick={() => store.logout()}
                  className="hidden lg:flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 text-[10px] uppercase tracking-widest font-bold transition-colors cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => store.setLoginOpen(true)}
                className="hidden lg:flex items-center gap-1.5 bg-[var(--rose-gold)] hover:bg-[var(--brown)] text-white px-5 py-2.5 text-[10px] uppercase tracking-widest font-bold transition-colors ml-2 cursor-pointer"
              >
                JOIN US <Heart size={12} className="fill-white" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Outlet */}
      <main className="flex-1 flex flex-col">{children}</main>

      {/* Footer (Template Style) */}
      <footer className="w-full bg-white text-[var(--brown)] border-t border-gray-100 pt-16">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: MENU */}
          <div className="border-b border-[var(--border)]/30 md:border-none pb-4 md:pb-0">
            <h3
              className="font-button text-[10px] uppercase tracking-[0.2em] font-bold mb-4 md:mb-6 flex justify-between items-center cursor-pointer md:cursor-default"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              MENU
              <ChevronDown
                size={14}
                className={`md:hidden transition-transform duration-300 ${mobileMenuOpen ? "rotate-180" : ""}`}
              />
            </h3>
            <ul
              className={`space-y-3 text-xs font-sans overflow-hidden transition-all duration-300 ${mobileMenuOpen ? "max-h-96 opacity-100 mb-4 md:mb-0" : "max-h-0 opacity-0 md:max-h-96 md:opacity-100"}`}
            >
              <li>
                <Link to="/about" className="hover:text-[var(--rose-gold)] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[var(--rose-gold)] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: QUICK LINKS */}
          <div className="border-b border-[var(--border)]/30 md:border-none pb-4 md:pb-0">
            <h3
              className="font-button text-[10px] uppercase tracking-[0.2em] font-bold mb-4 md:mb-6 flex justify-between items-center cursor-pointer md:cursor-default"
              onClick={() => setMobileQuickLinksOpen(!mobileQuickLinksOpen)}
            >
              QUICK LINKS
              <ChevronDown
                size={14}
                className={`md:hidden transition-transform duration-300 ${mobileQuickLinksOpen ? "rotate-180" : ""}`}
              />
            </h3>
            <ul
              className={`space-y-3 text-xs font-sans overflow-hidden transition-all duration-300 ${mobileQuickLinksOpen ? "max-h-96 opacity-100 mb-4 md:mb-0" : "max-h-0 opacity-0 md:max-h-96 md:opacity-100"}`}
            >
              <li>
                <Link to="/privacy" className="hover:text-[var(--rose-gold)] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[var(--rose-gold)] transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="hover:text-[var(--rose-gold)] transition-colors">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/returns" className="hover:text-[var(--rose-gold)] transition-colors">
                  Return/ Exchange & Refund
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[var(--rose-gold)] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  to="/cancellation"
                  className="hover:text-[var(--rose-gold)] transition-colors"
                >
                  Cancellation Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: SIGN UP AND SAVE */}
          <div className="border-b border-[var(--border)]/30 md:border-none pb-4 md:pb-0">
            <h3
              className="font-button text-[10px] uppercase tracking-[0.2em] font-bold mb-4 md:mb-6 flex justify-between items-center cursor-pointer md:cursor-default"
              onClick={() => setMobileSignUpOpen(!mobileSignUpOpen)}
            >
              SIGN UP AND SAVE
              <ChevronDown
                size={14}
                className={`md:hidden transition-transform duration-300 ${mobileSignUpOpen ? "rotate-180" : ""}`}
              />
            </h3>
            <div
              className={`overflow-hidden transition-all duration-300 ${mobileSignUpOpen ? "max-h-96 opacity-100 mb-4 md:mb-0" : "max-h-0 opacity-0 md:max-h-96 md:opacity-100"}`}
            >
              <p className="text-[11px] font-sans text-[var(--brown)]/80 mb-4 leading-relaxed">
                Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
              </p>
              <form className="relative border-b border-[var(--brown)]/30 mb-6 group hover:border-[var(--brown)] transition-colors">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-transparent py-2 text-xs text-[var(--brown)] placeholder:text-[var(--brown)]/50 focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-[var(--brown)]/60 hover:text-[var(--rose-gold)] transition-colors"
                >
                  <Mail size={16} />
                </button>
              </form>
              <div className="flex gap-4 text-[var(--brown)]/80">
                <a href="#" className="hover:text-[var(--rose-gold)] transition-colors">
                  <Instagram size={18} />
                </a>
                <a href="#" className="hover:text-[var(--rose-gold)] transition-colors">
                  <Facebook size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: CONTACT US */}
          <div className="border-b border-[var(--border)]/30 md:border-none pb-4 md:pb-0">
            <div className="mb-6 flex justify-center md:justify-start">
              <BrandLogoStacked className="scale-[0.85] origin-center md:origin-left" />
            </div>
            <h3
              className="font-button text-[10px] uppercase tracking-[0.2em] font-bold mb-4 md:mb-6 flex justify-between items-center cursor-pointer md:cursor-default"
              onClick={() => setMobileContactOpen(!mobileContactOpen)}
            >
              CONTACT US
              <ChevronDown
                size={14}
                className={`md:hidden transition-transform duration-300 ${mobileContactOpen ? "rotate-180" : ""}`}
              />
            </h3>
            <div
              className={`overflow-hidden transition-all duration-300 ${mobileContactOpen ? "max-h-96 opacity-100 mb-4 md:mb-0" : "max-h-0 opacity-0 md:max-h-96 md:opacity-100"}`}
            >
              <div className="text-[11px] font-sans text-[var(--brown)]/80 space-y-4 leading-relaxed">
                <p>
                  Shaaha Collectives,
                  <br />
                  Bengaluru, Karnataka
                </p>
                <p>
                  <strong className="text-[var(--brown)] font-bold text-xs block mb-1">
                    For Order Related Queries:
                  </strong>
                  +91 63640 39168
                </p>
                <p>
                  Please get in touch with the above
                  <br />
                  mentioned number on WhatsApp only
                  <br />
                  Mon - Sat (11 AM - 6 PM)
                  <br />
                  Or write to us on care@shaahacollectives.com
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright */}
        <div className="bg-[var(--rose-gold)] py-5 text-center">
          <div className="text-[10px] font-sans text-white tracking-widest">
            Shaaha Collectives Designs. © All Copyrights Reserved
          </div>
        </div>

        {/* Pink Footer Line */}
        <div className="h-3 w-full bg-[var(--rose-gold)]"></div>
      </footer>

      {/* --- DRAWERS AND MODALS --- */}
      {/* Sidebar Drawer */}
      {store.sidebarOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            onClick={() => store.setSidebarOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
          />
          <div className="relative w-80 max-w-full bg-[var(--background)] border-r border-[var(--border)]/40 p-6 flex flex-col justify-between shadow-2xl animate-fade-right">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[var(--border)]/40 mb-6">
                <BrandLogoStacked className="scale-75 origin-left" />
                <button onClick={() => store.setSidebarOpen(false)} className="p-1">
                  <X size={18} />
                </button>
              </div>
              <nav className="space-y-4 font-button">
                {store.isLoggedIn ? (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center p-3 rounded-xl border border-[var(--border)]/30 bg-[var(--cream)] text-xs">
                      <span className="font-mono">Logged In</span>
                      <Show when="signed-in">
                        <UserButton afterSignOutUrl="/" />
                      </Show>
                      <Show when="signed-out">
                        <button
                          onClick={() => {
                            store.logout();
                            store.setSidebarOpen(false);
                          }}
                          className="text-[10px] text-red-500 font-bold uppercase"
                        >
                          Logout
                        </button>
                      </Show>
                    </div>
                    <Link
                      to="/orders"
                      onClick={() => store.setSidebarOpen(false)}
                      className="flex items-center gap-2.5 w-full p-3 rounded-xl border border-[var(--border)]/30 bg-[var(--cream)] text-xs hover:bg-[var(--rose-gold)] hover:text-white transition-colors"
                    >
                      <ShoppingBag size={15} /> My Orders
                    </Link>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      store.setSidebarOpen(false);
                      store.setLoginOpen(true);
                    }}
                    className="flex items-center justify-between w-full p-3 rounded-xl border border-[var(--border)]/30 bg-[var(--cream)] text-xs"
                  >
                    <span className="flex items-center gap-2.5">
                      <User size={15} /> Login
                    </span>
                    <ChevronRight size={13} />
                  </button>
                )}
                <div className="p-3 rounded-xl border border-[var(--border)]/30 bg-[var(--cream)] text-xs">
                  <div className="font-bold border-b border-[var(--border)]/10 pb-2 mb-2">
                    Categories
                  </div>
                  <ul className="space-y-2 pl-4 text-foreground/80">
                    <li>
                      <Link to="/collections" onClick={() => store.setSidebarOpen(false)}>
                        New Arrivals
                      </Link>
                    </li>
                    <li>
                      <Link to="/collections" onClick={() => store.setSidebarOpen(false)}>
                        Bestsellers!
                      </Link>
                    </li>
                    <li>
                      <Link to="/collections" onClick={() => store.setSidebarOpen(false)}>
                        Shop Jewellery
                      </Link>
                    </li>
                    <li>
                      <Link to="/collections" onClick={() => store.setSidebarOpen(false)}>
                        Collections
                      </Link>
                    </li>
                    <li>
                      <Link to="/collections" onClick={() => store.setSidebarOpen(false)}>
                        Exclusive Sale
                      </Link>
                    </li>
                    <li>
                      <Link to="/collections" onClick={() => store.setSidebarOpen(false)}>
                        Gift Card
                      </Link>
                    </li>
                    <li>
                      <Link to="/about" onClick={() => store.setSidebarOpen(false)}>
                        About Us
                      </Link>
                    </li>
                  </ul>
                </div>
                <Link
                  to="/collections"
                  onClick={() => store.setSidebarOpen(false)}
                  className="flex items-center gap-2.5 w-full p-3 rounded-xl border border-[var(--border)]/30 bg-[var(--cream)] text-xs"
                >
                  Shop All
                </Link>
                <Link
                  to="/policies"
                  onClick={() => store.setSidebarOpen(false)}
                  className="flex items-center gap-2.5 w-full p-3 rounded-xl border border-[var(--border)]/30 bg-[var(--cream)] text-xs"
                >
                  Policies
                </Link>
              </nav>
            </div>
            <div className="border-t border-[var(--border)]/40 pt-5 text-center">
              <div className="text-[10px] text-foreground/40 font-button uppercase tracking-wider">
                © 2026 Shaaha Collectives
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {store.cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            onClick={() => store.setCartOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
          />
          <div className="relative w-[400px] max-w-full bg-[#f8f9fa] flex flex-col justify-between shadow-2xl animate-fade-left">
            {/* Header */}
            <div className="bg-white px-4 py-3 flex items-center justify-between border-b border-[var(--border)]/20 shadow-sm z-10">
              <h2 className="font-bold text-[15px]">
                Your Cart ({store.cart.reduce((sum, item) => sum + item.quantity, 0)} items)
              </h2>
              <button
                onClick={() => store.setCartOpen(false)}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Announcement */}
            <div className="bg-[#f06292] text-white py-2 px-4 flex items-center justify-between text-xs font-bold shadow-md z-10">
              <ChevronLeft size={14} className="cursor-pointer" />
              <span>We Ship Worldwide!</span>
              <ChevronRight size={14} className="cursor-pointer" />
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4 pb-48">
              {/* Cart Items */}
              <div className="bg-white rounded-lg shadow-sm border border-[var(--border)]/20 p-3 space-y-4">
                {store.cart.map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <img
                      src={item.product.img}
                      alt={item.product.name}
                      className="w-[72px] h-[72px] rounded-lg object-cover border border-[var(--border)]/20"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="text-[13px] font-medium leading-tight">
                          {item.product.name}
                        </h4>
                      </div>
                      <select className="text-[11px] border border-[var(--border)]/40 rounded p-1 w-24 bg-transparent outline-none mt-1 text-foreground/80">
                        <option>I love my ...</option>
                      </select>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-[var(--border)]/40 rounded bg-gray-50/50">
                          <button
                            onClick={() => store.updateCartQty(item.product.id, -1)}
                            className="p-1 px-2.5 text-gray-500 hover:text-black hover:bg-gray-100 transition-colors"
                          >
                            <Minus size={10} />
                          </button>
                          <span className="text-[11px] font-bold px-2">{item.quantity}</span>
                          <button
                            onClick={() => store.updateCartQty(item.product.id, 1)}
                            className="p-1 px-2.5 text-gray-500 hover:text-black hover:bg-gray-100 transition-colors"
                          >
                            <Plus size={10} />
                          </button>
                        </div>
                        <button
                          onClick={() => store.removeFromCart(item.product.id)}
                          className="text-[#f06292] p-1.5 hover:bg-[#f06292]/10 rounded transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {store.cart.length === 0 && (
                  <div className="text-center py-6 text-foreground/50 text-sm">
                    Your cart is empty.
                  </div>
                )}
              </div>

              {/* Gift Wrap */}
              <div className="bg-white rounded-lg shadow-sm border border-[var(--border)]/20 p-3 flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={store.giftWrap}
                  onChange={() => store.toggleGiftWrap()}
                  className="w-4 h-4 rounded border-gray-300 text-[var(--rose-gold)] focus:ring-[var(--rose-gold)]"
                />
                <span className="text-[13px] text-foreground/80 flex items-center gap-1">
                  <Gift size={14} className="text-[#f06292]" /> Gift wrap it @ ₹99 only
                </span>
              </div>

              {/* Coupon */}
              <div className="bg-white rounded-lg shadow-sm border border-[var(--border)]/20 p-3">
                <div className="relative">
                  <Percent
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-500"
                  />
                  <input
                    type="text"
                    placeholder="Enter Coupon Code"
                    value={store.couponCode}
                    onChange={(e) => store.applyPromo(e.target.value)}
                    className="w-full bg-transparent border border-[var(--border)]/40 rounded-lg py-2.5 pl-9 pr-3 text-[13px] outline-none focus:border-[var(--rose-gold)]"
                  />
                </div>
                <div className="text-center mt-3">
                  <button className="text-[12px] font-bold text-blue-700 hover:underline flex items-center justify-center gap-1 mx-auto">
                    View All Offers <ChevronRight size={12} />
                  </button>
                </div>
              </div>

              {/* Recommendations */}
              <div>
                <h3 className="text-[14px] font-bold mb-3">You May Also Love</h3>
                <div
                  className="flex gap-3 overflow-x-auto pb-2 snap-x hide-scrollbar"
                  style={{ scrollbarWidth: "none" }}
                >
                  {store.products.slice(0, 4).map((p) => (
                    <div
                      key={p.id}
                      className="min-w-[140px] bg-white rounded-lg shadow-sm border border-[var(--border)]/20 p-2 snap-start"
                    >
                      <img
                        src={p.img}
                        alt={p.name}
                        className="w-full h-[120px] object-cover rounded-md mb-2"
                      />
                      <h4 className="text-[11px] text-foreground/80 line-clamp-2 leading-tight mb-1 h-7">
                        {p.name}
                      </h4>
                      <div className="font-bold text-[13px] mb-2">₹{p.price.toLocaleString()}</div>
                      <button
                        onClick={() => {
                          store.addToCart(p);
                        }}
                        className="w-full py-1 text-[11px] font-bold text-[#f06292] border border-[#f06292] rounded-full hover:bg-[#f06292]/5 transition-colors"
                      >
                        + Add
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Summary Expandable */}
              <div className="bg-white rounded-lg shadow-sm border border-[var(--border)]/20 overflow-hidden">
                <button
                  onClick={() => setSummaryExpanded(!summaryExpanded)}
                  className="w-full p-4 flex items-center justify-between bg-white z-10 relative shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)]"
                >
                  <div className="flex items-center gap-2 text-[14px] font-bold">
                    <div className="bg-black text-white p-1 rounded-sm">
                      <ShoppingBag size={12} />
                    </div>
                    Estimated Total{" "}
                    {summaryExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                  <div className="text-[16px] font-bold">₹{cartTotal.toLocaleString()}</div>
                </button>

                {summaryExpanded && (
                  <div className="p-4 bg-gray-50/50 text-[13px] space-y-2.5">
                    <h3 className="font-bold text-[14px] mb-3">Order Summary</h3>
                    <div className="flex justify-between text-foreground/70">
                      <span>MRP total</span>
                      <span>₹{cartSubtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-emerald-500">
                      <span>Discount on MRP</span>
                      <span>₹0.00</span>
                    </div>
                    <div className="flex justify-between text-foreground/70">
                      <span>Cart Subtotal</span>
                      <span>₹{cartSubtotal.toLocaleString()}</span>
                    </div>
                    {store.giftWrap && (
                      <div className="flex justify-between text-foreground/70">
                        <span>Gift Wrap</span>
                        <span>₹99.00</span>
                      </div>
                    )}
                    <div className="flex justify-between text-emerald-500">
                      <span>Total discount</span>
                      <span>₹{discountAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-foreground/70">
                      <span>Prepaid Discount</span>
                      <span className="text-[11px] flex items-center gap-1">
                        To be calculated{" "}
                        <div className="w-3 h-3 rounded-full border border-foreground/30 flex items-center justify-center text-[8px]">
                          i
                        </div>
                      </span>
                    </div>
                    <div className="flex justify-between text-emerald-500">
                      <span>Shipping Charges</span>
                      <span>FREE</span>
                    </div>
                    <div className="flex justify-between text-emerald-500">
                      <span>Total savings</span>
                      <span>₹{discountAmount.toLocaleString()}</span>
                    </div>
                    <div className="h-px bg-[var(--border)]/30 my-3"></div>
                    <div className="flex justify-between font-bold text-[14px]">
                      <span>Estimated Total</span>
                      <span>₹{cartTotal.toLocaleString()}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Actions Fixed */}
            <div className="bg-white border-t border-[var(--border)]/20 p-4 absolute bottom-0 left-0 right-0 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
              <button
                onClick={handleCheckout}
                disabled={store.cart.length === 0}
                className="w-full bg-[#f06292] text-white py-3.5 rounded-lg font-bold text-[14px] disabled:opacity-50 flex flex-col items-center justify-center hover:bg-[#e91e63] transition-colors"
              >
                <span>CHECKOUT NOW</span>
                <span className="text-[9px] font-normal tracking-wide">
                  Get Exclusive Cashback Rewards on Wallets
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Wishlist Drawer */}
      {store.wishlistOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            onClick={() => store.setWishlistOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
          />
          <div className="relative w-[400px] max-w-full bg-[#f8f9fa] flex flex-col justify-between shadow-2xl animate-fade-left">
            {/* Header */}
            <div className="bg-white px-4 py-3 flex items-center justify-between border-b border-[var(--border)]/20 shadow-sm z-10">
              <h2 className="font-bold text-[15px]">
                Your Wishlist ({store.wishlist.length} items)
              </h2>
              <button
                onClick={() => store.setWishlistOpen(false)}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
              <div className="bg-white rounded-lg shadow-sm border border-[var(--border)]/20 p-3 space-y-4 font-sans">
                {store.wishlist.map((id) => {
                  const p = store.products.find((prod) => prod.id === id);
                  if (!p) return null;
                  return (
                    <div key={p.id} className="flex gap-3 items-center justify-between">
                      <div className="flex gap-3 items-center">
                        <img
                          src={p.img}
                          alt={p.name}
                          className="w-[60px] h-[60px] rounded-lg object-cover border border-[var(--border)]/20"
                        />
                        <div>
                          <h4 className="text-[12px] font-medium leading-tight line-clamp-1">
                            {p.name}
                          </h4>
                          <div className="font-bold text-[12px] mt-1">
                            ₹{p.price.toLocaleString()}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => {
                            store.addToCart(p);
                            store.toggleWishlist(p.id);
                            toast.success("Moved to cart!");
                            store.setCartOpen(true);
                          }}
                          className="bg-[var(--rose-gold)] text-white text-[10px] uppercase font-bold py-1.5 px-3 rounded hover:bg-black transition-colors"
                        >
                          Add to Cart
                        </button>
                        <button
                          onClick={() => store.toggleWishlist(p.id)}
                          className="text-red-500 hover:bg-red-50 p-1.5 rounded transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  );
                })}
                {store.wishlist.length === 0 && (
                  <div className="text-center py-6 text-foreground/50 text-xs">
                    Your wishlist is empty.
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white border-t border-[var(--border)]/20 p-4">
              <button
                onClick={() => store.setWishlistOpen(false)}
                className="w-full bg-black text-white py-3 rounded-lg font-bold text-[13px] hover:bg-gray-800 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Login Modal (Restored to match sketch) */}
      {store.loginOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => store.setLoginOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
          />
          <div className="relative w-full max-w-sm bg-[var(--background)] rounded-2xl border border-[var(--border)] p-6 shadow-2xl animate-fade-up overflow-hidden">
            <button
              onClick={() => store.setLoginOpen(false)}
              className="absolute top-4 right-4 p-1 hover:text-[var(--rose-gold)] text-foreground/60 transition-colors"
              aria-label="Close login dialog"
            >
              <X size={16} />
            </button>
            <div className="text-center mb-6">
              <img
                src={logoStacked}
                alt="Shaaha Collectives Logo"
                className="h-20 w-auto mx-auto mb-2 object-contain mix-blend-multiply"
              />
            </div>
            <div className="grid grid-cols-3 gap-2 py-3 bg-[var(--cream)] rounded-xl border border-[var(--border)]/45 text-center mb-5 text-[9px] font-bold text-[var(--foreground)]/80 select-none">
              <div>
                <div className="text-[var(--rose-gold)] mb-0.5">✔ 100%</div>Secure
              </div>
              <div className="border-x border-[var(--border)]/35">
                <div className="text-[var(--rose-gold)] mb-0.5">✔ 0 Sub.</div>fee
              </div>
              <div>
                <div className="text-[var(--rose-gold)] mb-0.5">✔ Lowest</div>price assurance.
              </div>
            </div>
            <div className="text-center text-xs font-button uppercase tracking-wider text-[var(--rose-gold)] font-bold mb-4">
              ✨ Unlock multiple discount ✨
            </div>
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {!showOtpField ? (
                <div>
                  <label className="block text-[10px] uppercase font-button tracking-wider text-foreground/60 mb-1.5 font-bold text-left">
                    Enter Ph No.
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-mono text-foreground/50 border-r border-[var(--border)]/40 pr-2.5">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={phoneNo}
                      onChange={(e) => setPhoneNo(e.target.value.replace(/\D/g, ""))}
                      placeholder="XXXXXXXXXX"
                      className="w-full bg-[var(--cream)] border border-[var(--border)] rounded-xl py-3 pl-16 pr-4 text-xs font-mono tracking-widest focus:outline-none focus:ring-1 focus:ring-[var(--rose-gold)] text-[var(--foreground)] placeholder:text-foreground/30"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-[10px] uppercase font-button tracking-wider text-foreground/60 mb-1.5 font-bold text-left">
                    Enter 4-Digit OTP
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={4}
                    value={otpVal}
                    onChange={(e) => setOtpVal(e.target.value.replace(/\D/g, ""))}
                    placeholder="XXXX"
                    className="w-full bg-[var(--cream)] border border-[var(--border)] rounded-xl py-3 px-4 text-center text-sm font-mono tracking-widest focus:outline-none focus:ring-1 focus:ring-[var(--rose-gold)] text-[var(--foreground)] placeholder:text-foreground/30"
                  />
                </div>
              )}
              <label className="flex gap-2.5 cursor-pointer select-none text-left">
                <input
                  type="checkbox"
                  checked={notifyConsent}
                  onChange={(e) => setNotifyConsent(e.target.checked)}
                  className="rounded border-[var(--border)] text-[var(--rose-gold)] focus:ring-[var(--rose-gold)] mt-0.5"
                />
                <span className="text-[10px] text-foreground/75 leading-tight">
                  notify me if any updates & offers
                </span>
              </label>
              <button
                type="submit"
                disabled={isAuthLoading}
                className="w-full bg-[var(--background)] border border-[var(--foreground)] hover:bg-[var(--foreground)] text-[var(--foreground)] hover:text-[var(--background)] text-xs font-button tracking-widest uppercase py-3.5 rounded-xl transition-all shadow-sm font-bold disabled:opacity-50"
              >
                {isAuthLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin"></span>
                    Processing...
                  </span>
                ) : showOtpField ? (
                  "Verify & Login"
                ) : (
                  "Send OTP"
                )}
              </button>
            </form>
            {showOtpField && (
              <div className="text-[10px] text-foreground/50 mt-3 text-center font-sans flex items-center justify-center gap-1">
                Didn't receive the code?{" "}
                <button
                  type="button"
                  disabled={cooldown > 0 || isAuthLoading}
                  onClick={handleResendOtp}
                  className="text-[var(--rose-gold)] font-bold hover:underline disabled:opacity-50 disabled:no-underline cursor-pointer"
                >
                  {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend OTP"}
                </button>
              </div>
            )}
            <div className="relative my-5 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[var(--border)]/30"></div>
              </div>
              <span className="relative bg-[var(--background)] px-3 text-[10px] uppercase tracking-wider text-foreground/45 font-bold">
                OR
              </span>
            </div>
            <button
              onClick={() => {
                store.login("9876543210");
              }}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-button tracking-widest uppercase py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 font-bold"
            >
              <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp
            </button>
            <div className="mt-5 border-t border-[var(--border)]/35 pt-4 text-left">
              <label className="flex gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rulesAccepted}
                  onChange={(e) => setRulesAccepted(e.target.checked)}
                  className="rounded border-[var(--border)] text-[var(--rose-gold)] focus:ring-[var(--rose-gold)] mt-0.5"
                />
                <span className="text-[9px] text-foreground/50 leading-tight">
                  have read all accept all rules & conditions
                </span>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Address Modal */}
      {store.addressOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs">
          <div onClick={() => store.setAddressOpen(false)} className="absolute inset-0" />
          <div className="relative w-[450px] max-w-full bg-white flex flex-col shadow-2xl animate-fade-left">
            <div className="p-5 overflow-y-auto flex-1">
              <h2 className="text-xl font-bold mb-6">Add Delivery Address</h2>

              <div className="space-y-4">
                <div className="relative">
                  <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-foreground/50">
                    Pincode *
                  </label>
                  <input
                    type="text"
                    value={addressPincode}
                    onChange={(e) => setAddressPincode(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:border-[var(--rose-gold)] outline-none"
                  />
                </div>

                <div className="flex gap-4">
                  <div className="relative flex-1">
                    <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-foreground/50">
                      City *
                    </label>
                    <input
                      type="text"
                      value={addressCity}
                      onChange={(e) => setAddressCity(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:border-[var(--rose-gold)] outline-none"
                    />
                  </div>
                  <div className="relative flex-1">
                    <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-foreground/50">
                      State *
                    </label>
                    <input
                      type="text"
                      value={addressState}
                      onChange={(e) => setAddressState(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:border-[var(--rose-gold)] outline-none"
                    />
                  </div>
                </div>

                <div className="relative">
                  <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-foreground/50 opacity-0">
                    Flat, House no. *
                  </label>
                  <input
                    type="text"
                    value={addressFlat}
                    onChange={(e) => setAddressFlat(e.target.value)}
                    placeholder="Flat, House no. *"
                    className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:border-[var(--rose-gold)] outline-none"
                  />
                </div>

                <div className="relative">
                  <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-foreground/50 opacity-0">
                    Apartment, Area, Sector, Village *
                  </label>
                  <input
                    type="text"
                    value={addressArea}
                    onChange={(e) => setAddressArea(e.target.value)}
                    placeholder="Apartment, Area, Sector, Village *"
                    className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:border-[var(--rose-gold)] outline-none"
                  />
                </div>
              </div>

              <div className="mt-8 mb-4 font-bold text-sm">Customer Information</div>

              <div className="space-y-4">
                <div className="relative">
                  <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-foreground/50 opacity-0">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={addressName}
                    onChange={(e) => setAddressName(e.target.value)}
                    placeholder="Full Name *"
                    className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:border-[var(--rose-gold)] outline-none"
                  />
                </div>

                <div>
                  <div className="relative">
                    <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-foreground/50 opacity-0">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={addressEmail}
                      onChange={(e) => setAddressEmail(e.target.value)}
                      placeholder="Email Address *"
                      className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:border-[var(--rose-gold)] outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-8 mb-3 text-sm">Save Address As</div>
              <div className="flex gap-3">
                <button
                  onClick={() => setAddressType("Home")}
                  className={`flex items-center gap-2 px-4 py-1.5 rounded-full border ${addressType === "Home" ? "border-[#f06292] text-[#f06292]" : "border-gray-300 text-gray-500"}`}
                >
                  Home
                  <div
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${addressType === "Home" ? "border-[#f06292]" : "border-gray-400"}`}
                  >
                    {addressType === "Home" && (
                      <div className="w-2 h-2 rounded-full bg-black"></div>
                    )}
                  </div>
                </button>
                <button
                  onClick={() => setAddressType("Work")}
                  className={`flex items-center gap-2 px-4 py-1.5 rounded-full border ${addressType === "Work" ? "border-[#f06292] text-[#f06292]" : "border-gray-300 text-gray-500"}`}
                >
                  Work
                  <div
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${addressType === "Work" ? "border-[#f06292]" : "border-gray-400"}`}
                  >
                    {addressType === "Work" && (
                      <div className="w-2 h-2 rounded-full bg-black"></div>
                    )}
                  </div>
                </button>
              </div>

              <div className="mt-8 mb-3 text-sm font-bold">Select Payment Method</div>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {["Google Pay", "PhonePe", "Paytm", "Cash on Delivery"].map((method: any) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${paymentMethod === method ? "border-[var(--rose-gold)] bg-[var(--rose-gold)]/5 text-black font-semibold" : "border-gray-200 text-gray-500 hover:border-gray-300"}`}
                  >
                    <span className="text-xs">{method}</span>
                    {method === "Cash on Delivery" && (
                      <span className="text-[9px] text-[var(--rose-gold)] mt-1 font-bold">
                        + ₹50 COD Fee
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {/* Mini billing summary in drawer */}
              <div className="border-t border-dashed border-gray-200 pt-4 text-xs space-y-2 text-foreground/75">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>
                    ₹{store.cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)}
                  </span>
                </div>
                {store.appliedDiscount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Coupon Discount ({store.appliedDiscount * 100}%):</span>
                    <span>
                      - ₹
                      {store.cart.reduce(
                        (sum, item) => sum + item.product.price * item.quantity,
                        0,
                      ) * store.appliedDiscount}
                    </span>
                  </div>
                )}
                {store.giftWrap && (
                  <div className="flex justify-between">
                    <span>Gift Wrap:</span>
                    <span>₹99</span>
                  </div>
                )}
                {paymentMethod === "Cash on Delivery" && (
                  <div className="flex justify-between text-[var(--rose-gold)] font-semibold">
                    <span>COD Handling Fee:</span>
                    <span>₹50</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-sm text-black border-t border-dashed border-gray-200 pt-2 mt-2">
                  <span>Grand Total:</span>
                  <span>
                    ₹
                    {store.cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0) -
                      store.cart.reduce(
                        (sum, item) => sum + item.product.price * item.quantity,
                        0,
                      ) *
                        store.appliedDiscount +
                      (store.giftWrap ? 99 : 0) +
                      (paymentMethod === "Cash on Delivery" ? 50 : 0)}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-[var(--border)]/20 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] bg-white relative z-10 flex gap-3">
              <button
                className="flex-1 bg-gray-100 text-gray-700 py-3.5 rounded-lg font-bold hover:bg-gray-200 transition-colors"
                onClick={() => {
                  store.setAddressOpen(false);
                }}
              >
                Cancel
              </button>
              <button
                className="flex-1 bg-[#f06292] text-white py-3.5 rounded-lg font-bold hover:bg-[#e91e63] transition-colors"
                onClick={() => {
                  const total = store.cart.reduce(
                    (sum, item) => sum + item.product.price * item.quantity,
                    0,
                  );
                  const discount = total * store.appliedDiscount;
                  const giftWrapFee = store.giftWrap ? 99 : 0;
                  const codCharge = paymentMethod === "Cash on Delivery" ? 50 : 0;
                  const finalTotal = total - discount + giftWrapFee + codCharge;
                  if (!addressName || !addressFlat || !addressArea || !addressEmail) {
                    toast.error("Please fill in all required address & email fields");
                    return;
                  }
                  const orderId = store.placeOrder(
                    finalTotal,
                    {
                      fullName: addressName,
                      flat: addressFlat,
                      area: addressArea,
                      city: addressCity,
                      state: addressState,
                      pincode: addressPincode,
                      type: addressType,
                      email: addressEmail,
                    },
                    paymentMethod,
                  );
                  toast.success("Order Placed Successfully!");
                  store.setAddressOpen(false);
                  store.setCartOpen(false);
                  navigate({ to: "/orders" });
                }}
              >
                Place Order (₹
                {store.cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0) -
                  store.cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0) *
                    store.appliedDiscount +
                  (store.giftWrap ? 99 : 0) +
                  (paymentMethod === "Cash on Delivery" ? 50 : 0)}
                )
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Promo Banner Popup Modal */}
      {showPromoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={handleClosePromo}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
          />
          <div className="relative w-full max-w-md bg-[#0f0e0c] border border-[var(--rose-gold)]/30 rounded-2xl p-8 shadow-2xl animate-fade-up text-center overflow-hidden">
            {/* Background elements */}
            <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-[var(--rose-gold)]/10 blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-24 -right-24 w-48 h-48 rounded-full bg-[var(--rose-gold)]/10 blur-3xl pointer-events-none"></div>

            <button
              onClick={handleClosePromo}
              className="absolute top-4 right-4 p-1 text-gray-500 hover:text-white transition-colors"
              aria-label="Close promotion dialog"
            >
              <X size={18} />
            </button>

            <div className="text-amber-400 text-3xl mb-3 flex justify-center">✨</div>
            <h3 className="text-[var(--rose-gold)] uppercase tracking-[0.3em] text-[10px] font-bold mb-2">
              Exclusive Launch Offer
            </h3>
            <h2 className="text-white font-display text-4xl mb-4 font-bold tracking-tight">
              Flat 30% OFF
            </h2>

            <p className="text-gray-300 text-xs leading-relaxed mb-6 font-serif italic max-w-sm mx-auto">
              Celebrate our grand launch! Elevate your luxury with our handcrafted necklace sets,
              earrings, and rings. Use the code at checkout or click below to grab the discount now.
            </p>

            <div className="inline-block bg-[var(--rose-gold)]/10 border border-[var(--rose-gold)]/30 px-6 py-2.5 rounded-lg font-mono text-[var(--rose-gold)] font-bold text-sm tracking-widest mb-8 select-all">
              NEWLAUNC
            </div>

            <button
              onClick={handleGrabNow}
              className="w-full bg-[var(--rose-gold)] hover:bg-white hover:text-black text-white text-xs font-bold font-button uppercase py-4 rounded-xl tracking-widest transition-all shadow-lg font-bold"
            >
              GRAB NOW
            </button>

            <button
              onClick={handleClosePromo}
              className="mt-4 block text-[9px] text-gray-500 hover:text-gray-300 uppercase tracking-widest font-bold mx-auto"
            >
              No thanks, I'll browse first
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <GlobalLayout>
        <Outlet />
      </GlobalLayout>
    </QueryClientProvider>
  );
}

function NotFoundComponent() {
  return (
    <div className="flex flex-col items-center justify-center py-32 px-4 flex-1">
      <h1 className="text-7xl font-display text-[var(--rose-gold)] mb-4">404</h1>
      <p className="font-button uppercase tracking-widest text-xs mb-8">Page Not Found</p>
      <Link
        to="/"
        className="bg-[var(--rose-gold)] text-white px-8 py-3 rounded-full font-button text-xs uppercase font-bold tracking-wider"
      >
        Back Home
      </Link>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(
    () => reportLovableError(error, { boundary: "tanstack_root_error_component" }),
    [error],
  );
  return (
    <div className="flex flex-col items-center justify-center py-32 px-4 flex-1">
      <h1 className="text-xl font-display mb-4">Something went wrong</h1>
      <button
        onClick={() => {
          router.invalidate();
          reset();
        }}
        className="bg-[var(--foreground)] text-[var(--background)] px-6 py-2 text-xs font-button uppercase rounded-full"
      >
        Try Again
      </button>
    </div>
  );
}
