import React, { useState } from 'react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer id="contact" className="bg-white text-black border-t border-black/10">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-black/10">
          {/* Newsletter */}
          <div className="md:col-span-5 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#767676]">
              Newsletter
            </p>
            <p className="text-[13px] text-[#555555] font-light max-w-sm leading-relaxed">
              Sign up for early access to new drops and restocks.
            </p>
            {subscribed ? (
              <p className="text-[11px] uppercase tracking-[0.2em] text-black pt-2">
                You&apos;re on the list.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="flex items-end gap-4 max-w-sm pt-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="flex-1 pb-2 border-b border-black/25 text-[12px] bg-transparent placeholder:text-[#999999] focus:outline-none focus:border-black"
                />
                <button
                  type="submit"
                  className="pb-2 text-[10px] uppercase tracking-[0.22em] border-b border-black hover:opacity-55 transition-opacity cursor-pointer"
                >
                  Join
                </button>
              </form>
            )}
          </div>

          {/* Minimal Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#767676]">
                Shop
              </p>
              <ul className="space-y-2 text-[12px] font-light text-[#444444]">
                <li>
                  <a href="#collection" className="hover:text-black transition-colors">
                    All Earrings
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-black transition-colors">
                    About Us
                  </a>
                </li>
                <li>Gift Cards</li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#767676]">
                Help
              </p>
              <ul className="space-y-2 text-[12px] font-light text-[#444444]">
                <li>Shipping &amp; Returns</li>
                <li>Jewelry Care</li>
                <li>2-Year Warranty</li>
              </ul>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#767676]">
                Studio
              </p>
              <p className="text-[12px] font-light text-[#444444] leading-relaxed">
                128 Mercer Street
                <br />
                New York, NY 10012
              </p>
            </div>
          </div>
        </div>

        {/* Centered Brand Mark */}
        <div className="pt-12 flex flex-col items-center gap-4 text-center">
          <span className="font-serif text-3xl tracking-[0.38em] uppercase pl-[0.38em]">
            SOLA
          </span>
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#8A8A8A]">
            © {new Date().getFullYear()} SOLA · All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};
