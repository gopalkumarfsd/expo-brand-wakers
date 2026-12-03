"use client";
import CarLogo from "../assets/CarLogo.png";
import { useLanguage } from "../i18n/LanguageProvider";

/* ========================================
   CLIENTS
======================================== */

const clients = [
  { name: "Client 01", logo: CarLogo },
  { name: "Client 02", logo: CarLogo },
  { name: "Client 03", logo: CarLogo },
  { name: "Client 04", logo: CarLogo },
  { name: "Client 05", logo: CarLogo },
  { name: "Client 06", logo: CarLogo },

  { name: "Client 07", logo: CarLogo },
  { name: "Client 08", logo: CarLogo },
  { name: "Client 09", logo: CarLogo },
  { name: "Client 10", logo: CarLogo },
  { name: "Client 11", logo: CarLogo },
  { name: "Client 12", logo: CarLogo },

  { name: "Client 13", logo: CarLogo },
  { name: "Client 14", logo: CarLogo },
  { name: "Client 15", logo: CarLogo },
  { name: "Client 16", logo: CarLogo },
  { name: "Client 17", logo: CarLogo },
  { name: "Client 18", logo: CarLogo },
];

/* ========================================
   3 ROWS
======================================== */

const rowOne = clients.slice(0, 6);
const rowTwo = clients.slice(6, 12);
const rowThree = clients.slice(12, 18);

/* ========================================
   LOGO CARD
======================================== */

function LogoCard({ client }) {
  return (
    <div
      className="
        client-logo-card
        group
        relative
        z-10
        flex
        h-[76px]
        w-[180px]
        2xl:h-[94px]
        2xl:w-[250px]
        shrink-0
        items-center
        justify-center
        rounded-2xl
        2xl:rounded-3xl
        border
        border-neutral-200/80
        bg-white
        px-5
        2xl:px-6
        shadow-[0_2px_10px_rgba(0,0,0,0.03)]
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-[#ef4f25]/40
        hover:shadow-[0_12px_30px_rgba(239,79,37,0.1)]
        sm:h-[82px]
        sm:w-[205px]
        lg:h-[88px]
        lg:w-[225px]
      "
    >
      
      

<img
  src={client.logo.src}
  alt={client.name}
  className="
    absolute inset-0
    h-full w-full
    object-fill
    transition-transform duration-300
    group-hover:opacity-100
  "
  loading="lazy"
/>


    </div>
  );
}

/* ========================================
   LOGO SET
======================================== */

function LogoSet({ items }) {
  return (
    <div
      className="
        clients-logo-set
        flex
        shrink-0
        gap-4
        pr-4
        2xl:gap-6
        2xl:pr-6
        sm:gap-5
        sm:pr-5
      "
    >
      {items.map((client, index) => (
        <LogoCard
          key={`${client.name}-${index}`}
          client={client}
        />
      ))}
    </div>
  );
}

/* ========================================
   LOGO ROW (Full Width with repeated sets)
======================================== */

function LogoRow({ items, animationClass }) {
  return (
    <div className="relative w-full overflow-hidden py-2 2xl:py-3">
      {/* ========================================
          LEFT FADE
      ======================================== */}

      <div
        className="
          pointer-events-none
          absolute
          left-0
          top-0
          z-20
          h-full
          w-12
          2xl:w-28
          bg-gradient-to-r
          from-white
          to-transparent
          sm:w-16
          lg:w-20
        "
      />

      {/* ========================================
          RIGHT FADE
      ======================================== */}

      <div
        className="
          pointer-events-none
          absolute
          right-0
          top-0
          z-20
          h-full
          w-12
          2xl:w-28
          bg-gradient-to-l
          from-white
          to-transparent
          sm:w-16
          lg:w-20
        "
      />

      {/* ========================================
          MARQUEE (4 Sets for Full-Width Loop)
      ======================================== */}

      <div className={`clients-marquee ${animationClass}`}>
        <LogoSet items={items} />
        <LogoSet items={items} />
        <LogoSet items={items} />
        <LogoSet items={items} />
      </div>
    </div>
  );
}

/* ========================================
   CLIENTS SECTION
======================================== */

function Clients() {
  const { t } = useLanguage();

  return (
    <section
      id="clients"
      className="
        relative
        overflow-hidden
        bg-white
        py-16
        sm:py-20
        lg:py-24
        2xl:py-28
      "
    >
      {/* ========================================
          LOCAL ANIMATION
      ======================================== */}

      <style>
        {`
          .clients-marquee {
            display: flex;
            width: max-content;
            flex-shrink: 0;
            will-change: transform;
          }

          .clients-scroll-left {
            animation: clientsMoveForward 38s linear infinite;
          }

          .clients-scroll-right {
            animation: clientsMoveBackward 42s linear infinite;
          }

          .clients-scroll-left-slow {
            animation: clientsMoveForwardSlow 48s linear infinite;
          }

          @keyframes clientsMoveForward {
            from {
              transform: translateX(-50%);
            }
            to {
              transform: translateX(0);
            }
          }

          @keyframes clientsMoveBackward {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-50%);
            }
          }

          @keyframes clientsMoveForwardSlow {
            from {
              transform: translateX(-50%);
            }
            to {
              transform: translateX(0);
            }
          }

          @media (max-width: 1024px) {
            .clients-scroll-left {
              animation-duration: 28s;
            }
            .clients-scroll-right {
              animation-duration: 31s;
            }
            .clients-scroll-left-slow {
              animation-duration: 38s;
            }
          }

          @media (max-width: 640px) {
            .clients-scroll-left {
              animation-duration: 22s;
            }
            .clients-scroll-right {
              animation-duration: 25s;
            }
            .clients-scroll-left-slow {
              animation-duration: 30s;
            }
          }

          .clients-marquee:hover {
            animation-play-state: paused;
          }

          @media (prefers-reduced-motion: reduce) {
            .clients-marquee {
              animation-play-state: paused !important;
            }
          }
        `}
      </style>

      {/* ========================================
          BACKGROUND GLOW
      ======================================== */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-80
          w-80
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#ef4f25]/5
          blur-[140px]
        "
      />

      <div className="relative w-full">
        {/* ========================================
            HEADING (Centered inside standard width)
        ======================================== */}

        <div className="mx-auto w-full max-w-[1600px] px-[clamp(1.25rem,5vw,6rem)] text-center">
          {/* LABEL */}

          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 shrink-0 bg-[#ef4f25] sm:w-12" />

            <p
              className="
                whitespace-nowrap
                text-[11px]
                font-bold
                uppercase
                tracking-[0.18em]
                text-[#ef4f25]
                sm:text-xs
                lg:text-sm
                2xl:text-[15px]
              "
            >
              {t("Our Clients")}
            </p>

            <span className="h-[2px] w-10 shrink-0 bg-[#ef4f25] sm:w-12" />
          </div>

          {/* MAIN HEADING */}

          <h2 className="mx-auto w-full font-bold leading-tight tracking-[-0.045em] text-[#3d3d3d] text-[clamp(2.2rem,4vw+1rem,4.5rem)]">
            {t("Trusted by Brands")}{" "}
            <span className="text-[#ef4f25]">
              {t("Across Industries.")}
            </span>
          </h2>
        </div>

        {/* ========================================
            CLIENT MARQUEE ROWS (Full Display Width)
        ======================================== */}

        <div
          className="
            mt-12
            space-y-5
            sm:mt-14
            sm:space-y-6
            lg:mt-16
            2xl:space-y-8
            w-full
            overflow-hidden
          "
        >
          {/* ROW 1 */}
          <LogoRow
            items={rowOne}
            animationClass="clients-scroll-left"
          />

          {/* ROW 2 */}
          <LogoRow
            items={rowTwo}
            animationClass="clients-scroll-right"
          />

          {/* ROW 3 */}
          <LogoRow
            items={rowThree}
            animationClass="clients-scroll-left-slow"
          />
        </div>
      </div>
    </section>
  );
}

export default Clients; 