import { HeroInteractiveStage } from "@/components/HeroInteractiveStage";

export default function Home() {
  return (
    <div id="top" className="min-h-dvh flex flex-col">
      <HeroInteractiveStage
        backdropWatermark={
          <div className="w-full h-full flex items-center justify-center px-gutter-lg overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo.png"
              alt=""
              className="w-[75vw] max-w-[540px] h-auto object-contain opacity-[0.06]"
            />
          </div>
        }
        watermark={
          <div className="animate-editorial-watermark w-full h-full flex items-start justify-center pt-36 sm:pt-32 md:pt-40 lg:pt-44 px-gutter-md select-none overflow-hidden">
            <span className="hero-watermark font-display font-medium text-burgundy/90 whitespace-nowrap">
              Coming Soon
            </span>
          </div>
        }
        model={
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src="/images/hero-model-cutout.png"
            alt="NextGen Salon editorial beauty portrait"
            className="animate-editorial-model absolute inset-x-0 bottom-0 w-full h-[84%] sm:h-[92%] md:h-[103%] object-cover object-top select-none"
          />
        }
        header={
          <header className="animate-editorial-header relative z-10 w-full max-w-6xl mx-auto px-gutter-lg md:px-page-margin pt-gutter-md sm:pt-gutter-lg pb-gutter-sm sm:pb-gutter-md flex items-center justify-between gap-gutter-md">
            <a
              href="#top"
              className="inline-flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo.png"
                alt="NextGen Salon"
                className="h-14 sm:h-16 md:h-[68px] w-auto object-contain"
              />
            </a>
          </header>
        }
        bottomContent={
          <div className="w-full max-w-6xl mx-auto px-gutter-lg md:px-page-margin pb-gutter-lg sm:pb-gutter-xl pt-gutter-md sm:pt-gutter-lg flex flex-col items-center text-center">
            {/* Bottom Centered Display Headline */}
            <div className="animate-editorial-headline flex flex-col items-center gap-gutter-md">
              <h1
                data-component-id="typography-display"
                data-component-type="typography"
                data-component-variant="display"
                data-design-text-token="display-lg"
                className="font-display text-headline-lg-mobile sm:text-headline-lg lg:text-[44px] lg:leading-[52px] tracking-[-0.015em] font-medium text-light-on-primary text-balance"
              >
                A Premium Salon Experience is
                <br />
                <em className="italic">Arriving Soon</em>
              </h1>
            </div>
          </div>
        }
      />
    </div>
  );
}
