import { site } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function WhatsAppFloat() {
  const text = encodeURIComponent("Hello Hinaya Consultancy, I'd like to discuss my project.");
  return (
    <a
      href={`${site.whatsappHref}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-[#1f9e55] p-3.5 text-white shadow-[0_16px_40px_-12px_rgb(31_158_85/0.7)] transition-transform hover:-translate-y-1 md:bottom-7 md:right-7"
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium transition-all duration-500 group-hover:max-w-40 group-hover:pr-1 md:inline">
        Chat on WhatsApp
      </span>
    </a>
  );
}
