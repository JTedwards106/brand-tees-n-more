import { NavLink } from "react-router";
import { useCart } from "../../context/useCart";
import { Header } from "../Home/Header";

export function OrderHeader() {
  const { count } = useCart();

  return (
    <>
      <header className="fixed top-0 w-full z-50 pt-safe bg-surface-container-lowest/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] xl:hidden">
        <div className="h-16 px-margin flex items-center justify-between">
          <div className="flex items-center gap-space-xs min-w-0">
            <NavLink
              to={"/cart"}
              aria-label="Go back"
              className="w-11 h-11 flex items-center justify-center rounded-full text-on-surface hover:bg-surface-container transition-colors shrink-0"
            >
              <span className="text-[24px]">
                <i className="fa-solid fa-arrow-left"></i>
              </span>
            </NavLink>
            <h1 className="font-title-lg text-title-lg text-on-surface ml-1 truncate">
              Order request
            </h1>
          </div>
          <div className="flex items-center gap-space-sm sm:gap-space-md shrink-0">
            <a
              aria-label="Chat on WhatsApp"
              className="flex items-center justify-center gap-space-xs bg-[#25D366] text-white px-space-sm sm:px-space-md py-space-sm rounded-full font-label-md text-label-md shadow-sm hover:opacity-95 transition-all"
              href="https://wa.me/18765558337"
              rel="noopener noreferrer"
              target="_blank"
            >
              <span className="text-lg leading-none">
                <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
              </span>
            </a>
            <NavLink
              to="/cart"
              aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
              className="inline-flex items-center gap-space-xs bg-on-surface text-surface-container-lowest px-space-sm sm:px-space-md py-space-sm rounded-full font-label-md text-label-md hover:bg-on-surface/90 transition-all"
            >
              <span className="text-base">
                <i className="fa-solid fa-cart-shopping"></i>
              </span>
              <span className="hidden sm:inline">Cart</span>
              <span className="bg-primary-container text-on-primary-container font-label-sm text-label-sm px-space-xs py-0.5 rounded-full">
                {count}
              </span>
            </NavLink>
          </div>
        </div>
      </header>
      <div className="hidden xl:block">
        <Header />
      </div>
    </>
  );
}
