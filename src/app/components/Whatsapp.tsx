import { BRAND_NAME } from "../data/general";
import { useEffect, useState } from "react";

const WhatsAppButton = () => {
  const [scrolled, setScrolled] = useState(false);
  const PhoneNumber = BRAND_NAME.contact.number;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <a
      href={`https://wa.me/91${PhoneNumber}?text=Hello%20I%20am%20interested`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-6 z-50 bg-green-500 p-1 rounded-full shadow-lg hover:scale-110"
      style={{
        bottom: scrolled ? "85px" : "24px",
        transition: "bottom 0.4s ease-in-out",
      }}
    >
      <img
        width={50}
        height={50}
        src="https://img.icons8.com/?size=100&id=AltfLkFSP7XN&format=png&color=000000"
        alt="WhatsApp Icon"
      />
    </a>
  );
};

export default WhatsAppButton;
