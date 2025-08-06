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
    <footer className="bg-[#061829] text-gray-300 py-10">
      <div className="max-w-6xl mx-auto px-5 space-y-10">

        {/* Logo & About */}
        <div className="flex flex-col items-center space-y-3">
          <img src={Logo} alt="Logo" className="w-28" />
          <p className="text-center text-sm max-w-lg">
            DialKaraikudi connects you with trusted professionals across India, making it easy to discover and hire the right experts nearby.
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-4">
          {socialLinks.map((item, idx) => {
            const Icon = item.icon;
            return (
              <a
                key={idx}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-cyan-400 text-lg transition"
              >
                <Icon />
              </a>
            );
          })}
        </div>

        {/* Grid Links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm">

          <div className="space-y-3">
            <h4 className="font-semibold text-white">Quick Links</h4>
            {quickLinks.map((link, idx) => (
              <Link key={idx} to={link.path} className="block hover:text-cyan-300">
                {link.title}
              </Link>
            ))}
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-white">Our Offices</h4>
            {officeLocations.map((office, idx) => (
              <div key={idx}>
                <h5 className="text-cyan-400">{office.name}</h5>
                <p className="text-gray-400">{office.address}</p>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-white">Contact</h4>
            <div className="flex items-center gap-2">
              <MdEmail className="text-cyan-400" />
              <span>admin@dialkaraikudi.com</span>
            </div>
            <div className="flex items-center gap-2">
              <FaPhoneAlt className="text-cyan-400" />
              <span>+91 9442338670</span>
            </div>
            <div>
              <p className="text-green-400 font-medium">Coming Soon</p>
              <img src={Google_play} alt="Google Play" className="w-28 mt-1" />
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="border-t border-cyan-800 pt-5 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 gap-3">
          <p>© {new Date().getFullYear()} Sunglasschettinad Retail Private Limited. All rights reserved.</p>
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
