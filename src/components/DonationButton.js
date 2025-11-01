// src/components/DonationButton.js
import Link from 'next/link';

export default function DonationButton({ text = "¡Dona Ahora y Ayuda a una Familia!" }) {
  // En un proyecto real, 'href' sería la URL de tu plataforma de donación (PayPal, etc.)
  const donationLink = "https://tu-plataforma-de-donacion.com/link"; 
  
  return (
    <Link href={donationLink} passHref target="_blank" rel="noopener noreferrer">
      <button
        className="
          bg-green-500 
          hover:bg-green-600 
          text-white 
          font-bold 
          py-4 
          px-10 
          rounded-lg 
          shadow-xl 
          hover:shadow-2xl 
          transition 
          duration-300 
          ease-in-out 
          transform 
          hover:scale-105
          text-xl
          uppercase
          tracking-wider
        "
      >
        {text} 🙏
      </button>
    </Link>
  );
}