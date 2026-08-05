"use client";
import { FaCcVisa, FaCcMastercard, FaCcPaypal, FaCcAmex } from "react-icons/fa";
import {
  FaFacebookF,
  FaYoutube,
  FaPinterestP,
  FaInstagram,
} from "react-icons/fa";
import {
  Truck,
  RotateCcw,
  ShieldCheck,
  Gift,
  Headphones,
  MessageCircle,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white mt-16">
      {/* Top Features */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-5 gap-6 text-center pb-10 max-md:grid-cols-2 max-sm:grid-cols-1">
          <div>
            <Truck className="mx-auto mb-3 text-gray-600" size={32} />
            <h4 className="font-semibold">Free Shipping</h4>
            <p className="text-sm text-gray-500">For all Orders Over $100</p>
          </div>

          <div>
            <RotateCcw className="mx-auto mb-3 text-gray-600" size={32} />
            <h4 className="font-semibold">30 Days Returns</h4>
            <p className="text-sm text-gray-500">For an Exchange Product</p>
          </div>

          <div>
            <ShieldCheck className="mx-auto mb-3 text-gray-600" size={32} />
            <h4 className="font-semibold">Secured Payment</h4>
            <p className="text-sm text-gray-500">Payment Cards Accepted</p>
          </div>

          <div>
            <Gift className="mx-auto mb-3 text-gray-600" size={32} />
            <h4 className="font-semibold">Special Gifts</h4>
            <p className="text-sm text-gray-500">Our First Product Order</p>
          </div>

          <div>
            <Headphones className="mx-auto mb-3 text-gray-600" size={32} />
            <h4 className="font-semibold">Support 24/7</h4>
            <p className="text-sm text-gray-500">Contact us Anytime</p>
          </div>
        </div>

        {/* Middle Footer */}
        <div className="grid grid-cols-4 gap-10 py-10 max-lg:grid-cols-2 max-sm:grid-cols-1">
          <div>
            <h3 className="font-semibold text-xl mb-4">Contact us</h3>

            <p className="text-gray-500 text-sm">
              Classyshop - Mega Super Store
            </p>

            <p className="text-gray-500 text-sm">
              507-Union Trade Centre France
            </p>

            <p className="mt-6 text-gray-500 text-sm">sales@yourcompany.com</p>

            <h2 className="text-emerald-500 font-bold text-3xl mt-4">
              (+91) 9876-543-210
            </h2>

            <div className="flex items-center gap-3 mt-6">
              <MessageCircle size={30} className="text-emerald-500" />
              <div>
                <p className="font-medium">Online Chat</p>
                <p className="text-gray-500 text-sm">Get Expert Help</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-xl mb-4">Products</h3>

            <ul className="space-y-2 text-gray-500">
              <li>Prices drop</li>
              <li>New products</li>
              <li>Best sales</li>
              <li>Contact us</li>
              <li>Sitemap</li>
              <li>Stores</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-xl mb-4">Our Company</h3>

            <ul className="space-y-2 text-gray-500">
              <li>Delivery</li>
              <li>Legal Notice</li>
              <li>Terms and conditions of use</li>
              <li>About us</li>
              <li>Secure payment</li>
              <li>Login</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-xl mb-4">
              Subscribe to newsletter
            </h3>

            <p className="text-gray-500 text-sm mb-4">
              Subscribe to our latest newsletter to get news about special
              discounts.
            </p>

            <input
              type="email"
              placeholder="Your Email Address"
              className="w-full border rounded-md px-4 py-3 outline-none"
            />

            <button className="bg-emerald-500 text-white px-6 py-3 rounded-md mt-3 font-semibold">
              SUBSCRIBE
            </button>

            <div className="mt-4 flex items-center gap-2">
              <input type="checkbox" />
              <span className="text-xs text-gray-500">
                I agree to the terms and conditions and privacy policy
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex justify-between items-center py-6 max-md:flex-col gap-2">
          <div className="flex items-center gap-2">
            <a
              href="#"
              className="w-9 h-9 flex items-center justify-center hover:bg-gray-100"
            >
              <FaFacebookF size={14} />
            </a>

            <a
              href="#"
              className="w-9 h-9 flex items-center justify-center hover:bg-gray-100"
            >
              <FaYoutube size={14} />
            </a>

            <a
              href="#"
              className="w-9 h-9 flex items-center justify-center hover:bg-gray-100"
            >
              <FaPinterestP size={14} />
            </a>

            <a
              href="#"
              className="w-9 h-9 flex items-center justify-center hover:bg-gray-100"
            >
              <FaInstagram size={14} />
            </a>
          </div>

          <p className="text-gray-500 text-sm">© 2024 - Ecommerce Template</p>

          <div className="flex items-center gap-3 text-4xl text-gray-600">
            <FaCcVisa />
            <FaCcMastercard />
            <FaCcAmex />
            <FaCcPaypal />
          </div>
        </div>
      </div>
    </footer>
  );
}
