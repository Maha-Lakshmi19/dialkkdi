import React from "react";
import Logo from "../assets/logo_01.png";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaWhatsapp,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import digitaly from "../assets/digitaly.png";
import Google_play from "../assets/Google_play.png";
import { Link } from "react-router-dom";

const Footer = () => {
  const socialLinks = [
    { icon: FaInstagram, href: "https://www.instagram.com/dialkaraikudi" },
    { icon: FaFacebookF, href: "https://www.facebook.com/dialkaraikudi" },
    { icon: FaWhatsapp, href: "https://whatsapp.com/channel/0029VawzheBHAdNd163xiA0N" },
    { icon: FaYoutube, href: "https://www.youtube.com/@dialkaraikudi" },
    { icon: FaLinkedinIn, href: "https://www.linkedin.com/company/dialkaraikudi" },
  ];

  const quickLinks = [
    { title: "About Us", path: "/aboutus" },
    { title: "Contact Us", path: "/contactus" },
    { title: "Shipping Policy", path: "/shippingpolicy" },
    { title: "Refund & Cancellation", path: "/cancellationpolicy" },
  ];

  const officeLocations = [
    {
      name: "Sales Office",
      address: "153, 13th St, Maxworth Nagar, Kovilambakkam, Chennai-600117",
    },
    {
      name: "Marketing Office",
      address: "No.32 F1 Sabarmathi dwaraka, Chandrasekaran Avenue, Thoraipakkam, Chennai-600097",
    },
    {
      name: "Development Centre",
      address: "8, Muthoorani East, Muthupatinam, Karaikudi-630001",
    },
    {
      name: "Registered Office",
      address: "20, Thirugana Sambanthar St, Kalanivasal Agraharam, Karaikudi-630002.",
    },
  ];

  return (
    <footer className="bg-[#081B33] text-gray-300 py-8">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Logo & About */}
          <div className="space-y-3">
            <div className="flex gap-3 items-center justify-between m-3">
              <img src={Logo} alt="Logo" className="w-24 cursor-pointer" />
              <img src={digitaly} alt="Digitaly" className="w-20 cursor-pointer" onClick={() => window.open("https://www.digitaly.live")} />
            </div>
            <p className="text-sm leading-relaxed">
              DialKaraikudi connects users across India with verified local professionals, making it simple to find and hire experts near you.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3 mt-4">
              {socialLinks.map((item, index) => {
                const Icon = item.icon;
                return (
                  <a
                    key={index}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-white text-[#081B33] hover:bg-cyan-500 transition"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <Link to={link.path} className="hover:text-cyan-300">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Location */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-3">Our Offices</h4>
            <div className="space-y-3 text-sm">
              {officeLocations.map((office, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <div>
                  <FaMapMarkerAlt className="text-cyan-400 mt-1" />
                  </div>
                  <div>
                    <h5 className="font-medium text-cyan-300">{office.name}</h5>
                    <p>{office.address}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Info & Coming Soon */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white mb-3">Contact</h4>
            <div className="flex items-center gap-2 text-sm">
              <MdEmail className="text-cyan-400" />
              <span>admin@dialkaraikudi.com</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <FaPhoneAlt className="text-cyan-400" />
              <span>+91 9442338670</span>
            </div>
            <div className="mt-4">
              <p className="text-green-400 font-semibold mb-2">Coming Soon</p>
              <img src={Google_play} alt="Google Play" className="w-28" />
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="border-t border-cyan-800 pt-4 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 gap-2">
          <p>© {new Date().getFullYear()} Sunglasschettinad Retail Private Limited. All Rights Reserved.</p>
          <div className="flex gap-3">
            <Link to="/privacypolicy" className="hover:text-cyan-300">Privacy Policy</Link>
            <span>•</span>
            <Link to="/terms" className="hover:text-cyan-300">Terms & Conditions</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
