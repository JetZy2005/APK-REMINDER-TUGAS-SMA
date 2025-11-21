
import React, { useState, useEffect } from 'react';

const QUOTES = [
  { text: "Masa depan adalah milik mereka yang menyiapkan hari ini.", author: "Anonim" },
  { text: "Barangsiapa tidak mau merasakan pahitnya belajar, ia akan merasakan hinanya kebodohan sepanjang hidupnya.", author: "Imam Syafi'i" },
  { text: "Pendidikan adalah senjata paling mematikan di dunia, karena dengan pendidikan, Anda dapat mengubah dunia.", author: "Nelson Mandela" },
  { text: "Jangan takut salah, takutlah jika tidak pernah mencoba.", author: "Anonim" },
  { text: "Hiduplah seolah engkau mati besok. Belajarlah seolah engkau hidup selamanya.", author: "Mahatma Gandhi" },
  { text: "Ilmu itu ada di mana-mana, pengetahuan di mana-mana, kalau kita bersedia membaca, dan bersedia mendengar.", author: "Felix Siauw" },
  { text: "Bermimpilah setinggi langit. Jika engkau jatuh, engkau akan jatuh di antara bintang-bintang.", author: "Soekarno" },
  { text: "Kegagalan adalah kesempatan untuk memulai lagi dengan lebih cerdas.", author: "Henry Ford" },
  { text: "Pendidikan bukan persiapan untuk hidup. Pendidikan adalah hidup itu sendiri.", author: "John Dewey" },
  { text: "Akar pendidikan itu pahit, tapi buahnya manis.", author: "Aristoteles" },
  { text: "Satu-satunya cara untuk melakukan pekerjaan hebat adalah dengan mencintai apa yang kamu lakukan.", author: "Steve Jobs" }
];

const QuoteCard: React.FC = () => {
  const [quote, setQuote] = useState(QUOTES[0]);
  const [fadeIn, setFadeIn] = useState(true);

  const randomize = () => {
    setFadeIn(false);
    // Short delay to allow fade out effect
    setTimeout(() => {
      let newQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
      // Try to get a different quote
      while (newQuote.text === quote.text && QUOTES.length > 1) {
         newQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
      }
      setQuote(newQuote);
      setFadeIn(true);
    }, 200);
  };

  useEffect(() => {
    // Set initial random quote
    const randomQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    setQuote(randomQuote);
  }, []);

  return (
    <div className="mb-8 relative group">
      {/* Blur glow effect behind the card */}
      <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
      
      <div className="relative bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 rounded-2xl shadow-xl p-6 md:p-8 text-white overflow-hidden">
        {/* Decorative background shapes */}
        <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-48 h-48 bg-purple-400 opacity-10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex-1">
             <div className="mb-4 text-blue-200 opacity-80">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z"></path>
                </svg>
             </div>
            <figure className={`transition-all duration-500 ease-in-out ${fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
              <blockquote className="text-xl md:text-2xl font-medium leading-relaxed font-serif text-white drop-shadow-md">
                "{quote.text}"
              </blockquote>
              <figcaption className="mt-4 text-sm font-bold text-blue-100 tracking-wider uppercase flex items-center gap-2">
                <span className="h-px w-8 bg-blue-300/50"></span>
                {quote.author}
              </figcaption>
            </figure>
          </div>

          <button 
            onClick={randomize}
            className="group relative p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white shadow-lg transition-all duration-300 active:scale-95 shrink-0"
            aria-label="Kutipan Baru"
            title="Kutipan Baru"
          >
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 group-hover:rotate-180 transition-transform duration-500">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuoteCard;
