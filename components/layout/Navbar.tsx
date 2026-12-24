'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { CLINIC_INFO, SERVICES } from '@/lib/avs-data';
import Button from '@/components/ui/Button';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const pathname = usePathname();

  // Close menus on page change
  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
    setServicesDropdownOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <>
    <header
      data-site-header
      className="fixed top-0 left-0 right-0 z-50 bg-[#17233D] text-white py-3.5 sm:py-4 border-b border-[#17233D] shadow-sm"
    >
      <div className="mx-auto flex max-w-site items-center justify-between px-4 sm:px-6 md:px-12">
        {/* Brand Logo - compact on mobile */}
        <Link
          href="/"
          className="group flex items-center no-underline focus-visible:outline-offset-4 flex-shrink-0 min-w-0"
          aria-label="Consultório Odontológico Dr. Marcelo"
        >
          <Image
            src="/marcelo-logo.png"
            alt="Logotipo do Consultório Odontológico Dr. Marcelo"
            width={56}
            height={56}
            priority
            className="h-[52px] w-[52px] flex-shrink-0 rounded-md bg-white p-1 object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-[52px] sm:w-[52px] md:h-[52px] md:w-[52px]"
          />
          <span className="ml-2 max-w-[170px] font-display text-14 font-semibold leading-tight text-white sm:ml-3 sm:text-18">Dr. Marcelo de Souza Bezerra</span>
        </Link>

        {/* Desktop Primary Navigation (Active on xl screens >= 1200px) */}
        <nav className="hidden xl:flex items-center gap-7 2xl:gap-8" aria-label="Main navigation">
          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesDropdownOpen(true)}
            onMouseLeave={() => setServicesDropdownOpen(false)}
          >
            <button
              type="button"
              className={`font-body text-15 py-2 transition-colors flex items-center gap-1.5 cursor-pointer ${
                SERVICES.some((service) => pathname?.startsWith(`/${service.slug}/`))
                  ? 'text-white font-semibold'
                  : 'text-white/80 hover:text-white font-medium'
              }`}
              aria-expanded={servicesDropdownOpen}
            >
              <span>Tratamentos</span>
              <span
                className={`w-1.5 h-1.5 border-r border-b border-white/60 transition-transform duration-200 ${
                  servicesDropdownOpen ? '-rotate-135 -translate-y-0.5' : 'rotate-45 translate-y-[-2px]'
                }`}
                aria-hidden="true"
              />
            </button>

            {/* Dropdown Panel with Pure White Background and Smooth Shadow */}
            {servicesDropdownOpen && (
              <div className="absolute top-full -left-4 pt-2 w-64 z-50 animate-fade-in">
                <div className="p-2 bg-[#17233D] text-white border border-[#17233D] shadow-[0_12px_36px_rgba(17,17,17,0.08)] rounded-2xl">
                  <div className="space-y-0.5">
                    {SERVICES.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/${s.slug}/`}
                        className={`block px-3.5 py-2 text-14 font-body transition-all duration-200 rounded-xl ${
                          pathname === `/${s.slug}/`
                            ? 'bg-[#17233D] text-white font-semibold shadow-xs'
                        : 'text-white/85 hover:bg-[#008CCB] hover:text-white hover:translate-x-1'
                        }`}
                      >
                        <span className="block font-medium">{s.navLabel}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/about/"
            className={`font-body text-15 py-2 transition-colors ${
              pathname === '/about/'
                ? 'text-white font-semibold'
                : 'text-white/80 hover:text-white font-medium'
            }`}
          >
            Sobre a clínica
          </Link>

          <Link
            href="/reviews/"
            className={`font-body text-15 py-2 transition-colors ${
              pathname?.startsWith('/reviews')
                ? 'text-white font-semibold'
                : 'text-white/80 hover:text-white font-medium'
            }`}
          >
            Avaliações
          </Link>

          <Link
            href="/team/"
            className={`font-body text-15 py-2 transition-colors ${
              pathname?.startsWith('/team')
                ? 'text-white font-semibold'
                : 'text-white/80 hover:text-white font-medium'
            }`}
          >
            Equipe
          </Link>

          <Link
            href="/orientacoes/"
            className={`font-body text-15 py-2 transition-colors ${
              pathname?.startsWith('/orientacoes')
                ? 'text-white font-semibold'
                : 'text-white/80 hover:text-white font-medium'
            }`}
          >
            Dicas odontológicas
          </Link>

          <Link
            href="/contact/"
            className={`font-body text-15 py-2 transition-colors ${
              pathname === '/contact/'
                ? 'text-white font-semibold'
                : 'text-white/80 hover:text-white font-medium'
            }`}
          >
            Contato
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <Link
            href="/quote/"
            className="hidden xl:inline-flex h-10 w-[176px] items-center justify-center rounded-md border border-white bg-white px-3 font-body text-13 font-semibold text-[#17233D] transition-colors hover:border-[#F2FAFD] hover:bg-[#F2FAFD] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap"
          >
            <span>Agendar consulta</span>
          </Link>

          {/* Mobile / Tablet Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-white focus-visible:outline-offset-2 flex items-center justify-center cursor-pointer rounded-lg hover:bg-[#17233D] transition-colors"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-controls="mobile-navigation"
            aria-expanded={mobileMenuOpen}
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span
                className={`w-full h-[2px] bg-white transition-transform duration-250 ${
                  mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`w-full h-[2px] bg-[#17233D] transition-opacity duration-200 ${
                  mobileMenuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`w-full h-[2px] bg-white transition-transform duration-250 ${
                  mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </div>
          </button>
        </div>
      </div>
    </header>

      {/* Mobile / Tablet Drawer Menu */}
      <div
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!mobileMenuOpen}
        className={`xl:hidden fixed inset-x-0 top-[103px] sm:top-[118px] md:top-[129px] bottom-0 bg-[#17233D] text-white border-t border-[#17233D] overflow-y-auto overscroll-contain px-4 sm:px-6 py-5 sm:py-6 flex flex-col justify-between z-[999] transition-all duration-300 ease-in-out shadow-2xl ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
      >
        <div className="flex flex-col space-y-4">
          <div>
            <button
              type="button"
              onClick={() => setMobileServicesOpen((open) => !open)}
              aria-expanded={mobileServicesOpen}
              aria-controls="mobile-services-list"
              className="flex min-h-12 w-full items-center justify-between py-2 text-left font-body text-13 font-bold uppercase tracking-wider text-white"
            >
              <span>Tratamentos</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className={`mr-1 h-4 w-4 text-white/70 transition-transform duration-200 ${
                  mobileServicesOpen ? 'rotate-180' : 'rotate-0'
                }`}
              >
                <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {mobileServicesOpen && (
              <div id="mobile-services-list" className="grid grid-cols-1 gap-1.5 pb-2 sm:grid-cols-2">
                {SERVICES.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/${s.slug}/`}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setMobileServicesOpen(false);
                    }}
                    className={`flex min-h-11 items-center rounded-md px-3 font-body text-15 transition-colors ${
                      pathname === `/${s.slug}/`
                        ? 'bg-[#17233D] font-semibold text-white'
                        : 'text-white hover:bg-[#008CCB] hover:text-white'
                    }`}
                  >
                    {s.navLabel}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#DCE8ED] flex flex-col space-y-3">
            <Link
              href="/about/"
              onClick={() => setMobileMenuOpen(false)}
              className={`font-body text-16 transition-colors ${
                pathname === '/about/' ? 'text-white font-semibold' : 'text-white hover:text-[#626B78]'
              }`}
            >
              Sobre a clínica
            </Link>
            <Link
              href="/reviews/"
              onClick={() => setMobileMenuOpen(false)}
              className={`font-body text-16 transition-colors ${
                pathname?.startsWith('/reviews') ? 'text-white font-semibold' : 'text-white hover:text-[#626B78]'
              }`}
            >
              Avaliações
            </Link>
            <Link
              href="/team/"
              onClick={() => setMobileMenuOpen(false)}
              className={`font-body text-16 transition-colors ${
                pathname?.startsWith('/team') ? 'text-white font-semibold' : 'text-white hover:text-[#626B78]'
              }`}
            >
              Equipe
            </Link>
            <Link
              href="/quote/"
              onClick={() => setMobileMenuOpen(false)}
              className={`font-body text-16 font-semibold text-white hover:underline`}
            >
              Agendar consulta
            </Link>
            <Link
              href="/orientacoes/"
              onClick={() => setMobileMenuOpen(false)}
              className={`font-body text-16 transition-colors ${
                pathname?.startsWith('/orientacoes') ? 'text-white font-semibold' : 'text-white hover:text-[#626B78]'
              }`}
            >
              Dicas odontológicas
            </Link>
            <Link
              href="/contact/"
              onClick={() => setMobileMenuOpen(false)}
              className={`font-body text-16 transition-colors ${
                pathname === '/contact/' ? 'text-white font-semibold' : 'text-white hover:text-[#626B78]'
              }`}
            >
              Contato
            </Link>
          </div>
        </div>

        <div className="pt-6 mt-6 border-t border-[#DCE8ED] flex flex-col gap-3 pb-8">
          <Button
            href="/quote/"
            variant="forest"
            size="lg"
            className="w-full"
            onClick={() => setMobileMenuOpen(false)}
          >
            Agendar consulta
          </Button>
          <a
            href={`tel:${CLINIC_INFO.contact.phone.replace(/[^0-9+]/g, '')}`}
            className="text-center font-body text-15 text-white py-2 font-semibold hover:text-[#626B78] transition-colors"
          >
            WhatsApp: {CLINIC_INFO.contact.phone}
          </a>
        </div>
      </div>
    </>
  );
}
