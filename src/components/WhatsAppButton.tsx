import { FaWhatsapp, FaInstagram } from 'react-icons/fa';

export default function WhatsAppButton() {
  const phoneNumber = '9890791900';
  const message = 'Hello! I would like to inquire about TV repair services.';
  const instagramUrl = 'https://www.instagram.com/tv.repair.wardha?bqrl=MXF4enBrMjExZWF5Yg==';

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 flex flex-col items-center gap-2.5 sm:gap-3 z-50 animate-fade-up">
      <a
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 text-white p-3.5 sm:p-4 rounded-full shadow-2xl hover:opacity-90 transition transform hover:scale-110 active:scale-95 group"
        aria-label="Follow us on Instagram"
      >
        <FaInstagram className="h-6 w-6 sm:h-7 sm:w-7" />
        <span className="hidden sm:block absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-slate-900 text-white px-3 py-2 rounded-lg text-sm font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition pointer-events-none">
          Follow on Instagram
        </span>
      </a>

      <button
        onClick={handleWhatsAppClick}
        className="relative bg-green-500 text-white p-3.5 sm:p-4 rounded-full shadow-2xl hover:bg-green-600 transition transform hover:scale-110 active:scale-95 group"
        aria-label="Contact us on WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-25 pointer-events-none"></span>
        <FaWhatsapp className="h-6 w-6 sm:h-7 sm:w-7 relative" />
        <span className="hidden sm:block absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-slate-900 text-white px-3 py-2 rounded-lg text-sm font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition pointer-events-none">
          Chat on WhatsApp
        </span>
      </button>
    </div>
  );
}
