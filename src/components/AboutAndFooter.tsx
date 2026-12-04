import React from 'react';
import { ArrowUp, Compass, Globe, LineChart } from 'lucide-react';

export const AboutAndFooter: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <section
        id="biz-haqimizda"
        className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8"
      >
        <div className="rounded-3xl border border-[#E8EAED] bg-[#F5F6F7] p-6 sm:p-10 dark:border-[#2A313D] dark:bg-[#1C2129]">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#6B9FD6]">SKYCAST haqida</p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#17191C] sm:text-3xl dark:text-[#F3F5F8]">
                Ob-havoni oldindan biling.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#858B94] dark:text-[#8E96A2]">
                SKYCAST — dunyoning istalgan nuqtasidagi joriy ob-havo holati, 24 soatlik va 7 kunlik prognozlar, interaktiv xarita hamda iqlim statistikasini qulay va aniq shaklda taqdim etuvchi global meteorologik platforma.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
              <div className="rounded-2xl border border-[#E8EAED] bg-white p-5 dark:border-[#2A313D] dark:bg-[#15191F]">
                <Globe className="h-5 w-5 text-[#6B9FD6]" />
                <h3 className="font-display mt-3 text-sm font-bold text-[#17191C] dark:text-[#F3F5F8]">
                  Global qamrov
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#858B94] dark:text-[#8E96A2]">
                  Open-Meteo Geocoding va Forecast API yordamida barcha qit’alardagi shaharlarning aniq koordinatalari va prognozlari.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E8EAED] bg-white p-5 dark:border-[#2A313D] dark:bg-[#15191F]">
                <LineChart className="h-5 w-5 text-[#6B9FD6]" />
                <h3 className="font-display mt-3 text-sm font-bold text-[#17191C] dark:text-[#F3F5F8]">
                  Aniq tahlil
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#858B94] dark:text-[#8E96A2]">
                  Chart.js grafiklari orqali harorat dinamikasi, yog‘ingarchilik ehtimoli, namlik va shamol tezligi vizual ko‘rinishda.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E8EAED] bg-white p-5 dark:border-[#2A313D] dark:bg-[#15191F]">
                <Compass className="h-5 w-5 text-[#6B9FD6]" />
                <h3 className="font-display mt-3 text-sm font-bold text-[#17191C] dark:text-[#F3F5F8]">
                  Interaktiv xarita
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#858B94] dark:text-[#8E96A2]">
                  Leaflet.js va OpenStreetMap orqali jahon shaharlari ob-havosini jonli xarita ustida kuzatish imkoniyati.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E8EAED] bg-white py-8 dark:border-[#2A313D] dark:bg-[#15191F]">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-display text-sm font-bold text-[#17191C] dark:text-[#F3F5F8]">
              SKYCAST · Ob-havoni oldindan biling.
            </p>
            <p className="mt-0.5 text-xs text-[#858B94] dark:text-[#8E96A2]">
              © {new Date().getFullYear()} SKYCAST. Ma’lumotlar manbasi: Open-Meteo va OpenStreetMap.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#858B94] dark:text-[#8E96A2]">
            <a href="#bosh-sahifa" className="hover:text-[#17191C] dark:hover:text-[#F3F5F8]">
              Bosh sahifa
            </a>
            <a href="#ob-havo" className="hover:text-[#17191C] dark:hover:text-[#F3F5F8]">
              Ob-havo
            </a>
            <a href="#xarita" className="hover:text-[#17191C] dark:hover:text-[#F3F5F8]">
              Xarita
            </a>
            <a href="#haftalik-prognoz" className="hover:text-[#17191C] dark:hover:text-[#F3F5F8]">
              7 kunlik prognoz
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#E8EAED] bg-[#F5F6F7] px-3 font-semibold text-[#17191C] transition-colors hover:border-[#6B9FD6] dark:border-[#2A313D] dark:bg-[#1C2129] dark:text-[#F3F5F8]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Yuqoriga</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};
