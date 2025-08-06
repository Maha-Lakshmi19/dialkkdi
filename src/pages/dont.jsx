import React, { useState } from "react";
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
  const [showPlayStore, setShowPlayStore] = useState(false);

  const socialLinks = [
    { icon: FaInstagram, color: "#E1306C", href: "https://www.instagram.com/dialkaraikudi" },
    { icon: FaFacebookF, color: "#4267B2", href: "https://www.facebook.com/dialkaraikudi" },
    { icon: FaWhatsapp, color: "#1DA1F2", href: "https://whatsapp.com/channel/0029VawzheBHAdNd163xiA0N" },
    { icon: FaYoutube, color: "#FF0000", href: "https://www.youtube.com/@dialkaraikudi" },
    { icon: FaLinkedinIn, color: "#0A66C2", href: "https://www.linkedin.com/company/dialkaraikudi" },
  ];

  const quickLinks = [
    { title: "About us", path: "/aboutus" },
    { title: "Contact us", path: "/contactus" },
    { title: "Shipping Policy", path: "/shippingpolicy" },
    { title: "Refund and Cancellation Policy", path: "/cancellationpolicy" },
  ];

  const officeLocations = [
    {
      name: "Sales Office",
      address: "153, 13th St, Maxworth Nagar, Kovilambakkam, Chennai-600117",
    },
    {
      name: "Marketing Office",
      address:
        "No.32 F1 Sabarmathi dwaraka, Chandrasekaran Avenue 2nd cross street, 2nd main road, Thoraipakkam, Chennai-600097",
    },
    {
      name: "Development Centre",
      address: "8, Muthoorani East, Muthupatinam, Karaikudi-630001",
    },
    {
      name: "Registered Office",
      address:
        "20, Thirugana sambanthar street, kalanivasal agragram, Karaikudi, Tamil Nadu, India - 630002.",
    },
  ];

  return (
    <footer className="bg-gradient-to-r from-[#0a4466] to-[#0b2541] text-white text-sm">
      <div className="w-full p-4 md:p-6 mx-auto py-6">

        {/* Top Section */}
        <div className="flex flex-col lg:flex-row flex-wrap justify-between gap-6">
          {/* Logo & About */}
          <div className="flex-1 min-w-[250px] space-y-3">
            <div className="flex items-center justify-between gap-4 pr-5">
              <img
                src={Logo}
                alt="Dialkaraikudi"
                className="w-28 sm:w-32 cursor-pointer transition-all duration-500 hover:scale-105"
              />
              <img
                src={digitaly}
                onClick={() => window.open("https://www.digitaly.live", "_blank")}
                alt="Digitaly"
                className="w-20 sm:w-24 cursor-pointer transition-all duration-500 hover:scale-105"
              />
            </div>
            <p className="text-white text-[13px] leading-relaxed">
              DialKaraikudi is a trusted digital platform connecting users across India with verified local
              service professionals, making it easy to discover and hire the right experts near you.
            </p>

            {/* Desktop social icons */}
            <div className="hidden lg:flex gap-3 justify-start flex-wrap">
              {socialLinks.map((item, i) => {
                const Icon = item.icon;
                return (
                  <a
                    key={i}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md transition-all duration-300 hover:scale-110 mt-6"
                    style={{ color: item.color }}
                  >
                    <Icon className="text-xl" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex-1 min-w-[200px] space-y-2">
            <h4 className="text-base font-semibold border-b border-cyan-700 pb-1">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2 hover:bg-cyan-800/20 p-1 rounded-lg transition-all duration-300"
                >
                  <span className="text-cyan-300">➝</span>
                  <Link
                    to={item.path}
                    className="text-cyan-100 hover:text-cyan-300 transition-all duration-300"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>

              {/* Coming Soon Play Store */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center mt-6 gap-3 border-t border-cyan-800 pt-4 ">
          <div
            className="flex items-center gap-2 justify-center md:justify-start cursor-pointer"
            onClick={() => setShowPlayStore(!showPlayStore)}
            onMouseEnter={() => setShowPlayStore(true)}
            onMouseLeave={() => setShowPlayStore(false)}
          >
            <p className="text-green-500 text-xs font-semibold">Coming Soon to</p>

            {showPlayStore && (
              <img
                src={Google_play}
                alt="Google Play"
                className="w-14 h-14 sm:w-16 sm:h-16 transition-all duration-500"
              />
            )}
          </div>
        </div>
          </div>

          {/* Office Locations */}
          <div className="flex-1 min-w-[220px] space-y-2">
            <h4 className="text-base font-semibold border-b border-cyan-700 pb-1">Our Location</h4>
            <div className="space-y-3">
              {officeLocations.map((office, idx) => (
                <div
                  key={idx}
                  className="flex gap-2 items-start p-2 rounded-lg shadow-md"
                >
                  <FaMapMarkerAlt className="text-cyan-300 w-4 h-4 mt-1" />
                  <div>
                    <h5 className="text-cyan-300 font-medium text-sm">{office.name}</h5>
                    <p className="text-gray-300 text-xs">{office.address}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile social icons */}
        <div className="flex lg:hidden gap-3 justify-center flex-wrap mt-6">
          {socialLinks.map((item, i) => {
            const Icon = item.icon;
            return (
              <a
                key={i}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md transition-all duration-300 hover:scale-110"
                style={{ color: item.color }}
              >
                <Icon className="text-xl" />
              </a>
            );
          })}
        </div>

      

      </div>

      {/* Bottom Footer */}
      <div className="bg-gradient-to-r from-[#081B33] to-[#062238] border-t border-[#12305E] py-4 px-4 flex flex-col md:flex-row md:justify-between md:items-center text-gray-200 text-xs gap-3 text-center">
        <p>© {new Date().getFullYear()} Sunglasschettinad Retail Private Limited. All Rights Reserved.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href="/privacypolicy" className="hover:text-cyan-300">
            Privacy Policy
          </a>
          <span>•</span>
          <a href="/terms" className="hover:text-cyan-300">
            Terms & Conditions
          </a>
        </div>
        <div className="flex flex-wrap justify-center gap-4 items-center">
          <div className="flex items-center gap-1 cursor-pointer hover:text-cyan-500">
            <MdEmail />
            <span>admin@dialkaraikudi.com</span>
          </div>
          <div className="flex items-center gap-1 cursor-pointer hover:text-cyan-500">
            <FaPhoneAlt />
            <span>+91 9442338670</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
