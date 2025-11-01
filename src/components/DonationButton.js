// src/components/DonationButton.js
import Link from 'next/link';

// Lo hacemos más flexible: acepta un 'href' y un 'text'
export default function DonationButton({
    href = "https://tu-plataforma-de-donacion.com/link-general",
    text = "¡Dona Ahora!"
}) {

    return (
        <Link href={href} passHref target="_blank" rel="noopener noreferrer">
            <button
                className="
          w-full // Hace que ocupe todo el ancho de su tarjeta
          bg-green-500 
          hover:bg-green-600 
          text-white 
          font-bold 
          py-3 
          px-6 
          rounded-lg 
          shadow-lg 
          hover:shadow-xl 
          transition 
          duration-300 
          ease-in-out 
          transform 
          hover:scale-105
          text-lg
          uppercase
        "
            >
                {text} 🙏
            </button>
        </Link>
    );
}