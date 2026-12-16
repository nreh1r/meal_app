import Link from "next/link"
import MealsComponent from "@/components/MealsComponent";
import { Suspense } from "react";

function MealsLoading() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }, (_, index) => (
        <div
          key={index}
          className="h-[390px] animate-pulse rounded-[1.75rem] bg-[#20261f]"
        />
      ))}
    </div>
  );
}

function HeroArtwork() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex aspect-[1.18] w-full max-w-[500px] items-center justify-center overflow-hidden rounded-[2.5rem] bg-[#26372b] shadow-[0_24px_70px_rgba(0,0,0,0.28)]"
    >
      <div className="absolute -right-20 -top-20 size-72 rounded-full bg-[#314b38]" />
      <div className="absolute -bottom-28 -left-20 size-80 rounded-full bg-[#344a37]" />
      <div className="absolute left-9 top-9 size-16 rounded-full border border-white/15" />
      <div className="absolute bottom-10 right-10 size-9 rounded-full bg-[#c99c62]" />

      <div className="absolute left-8 top-8 rounded-full bg-[#111811]/65 px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-[#c2d0b9] backdrop-blur">
        GOOD FOOD, GOOD MOOD
      </div>

      <div className="relative grid size-64 place-items-center rounded-full border-[14px] border-[#ffffff]/10 bg-[#d8cdb5] shadow-[0_22px_45px_rgba(0,0,0,0.32)] sm:size-72">
        <div className="grid size-48 place-items-center rounded-full border border-[#746e5f] bg-[#c9b991] text-8xl shadow-inner sm:size-56">
          🥗
        </div>
      </div>

      <div className="absolute bottom-8 left-8 rounded-2xl border border-white/10 bg-[#111811]/85 px-4 py-3 shadow-lg backdrop-blur">
        <p className="text-[10px] font-bold tracking-[0.18em] text-[#9ba78f]">
          A LITTLE INSPIRATION
        </p>
        <p className="mt-1 font-serif text-lg italic text-[#e2e8d9]">
          Start with something lovely.
        </p>
      </div>
    </div>
  )
}

export default async function Home() {
  return (
    <main className="min-h-screen bg-[#111510] text-[#eeefe9]">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 sm:px-10">
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label="Meal Notes home"
        >
          <span className="grid size-10 place-items-center rounded-2xl bg-[#314b38] text-xl text-[#f3d9a8] shadow-sm">
            *
          </span>
          <span className="text-sm font-bold tracking-[0.16em]">
            MEAL NOTES
          </span>
        </Link>

        <span className="hidden text-sm text-[#92988d] sm:block">
          A little inspiration for what to cook
        </span>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-16 pt-8 sm:px-10 sm:pt-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:pb-24">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#364033] bg-[#1a2019] px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-[#a3b298]">
            <span className="size-1.5 rounded-full bg-[#9aaf83]" />
            YOUR KITCHEN COLLECTION
          </p>

          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.03] tracking-[-0.055em] sm:text-7xl">
            Find your
            <br />
            <span className="font-serif font-normal italic text-[#a6b694]">
              next favourite.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-[#a0a398] sm:text-lg">
            Gather the meals you love, keep the ingredients close, and find a
            little inspiration for your next delicious day.
          </p>

          <a
            href="#meals"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#a7b695] px-6 py-3.5 text-sm font-semibold text-[#182018] shadow-[0_8px_24px_rgba(0,0,0,0.22)] transition hover:-translate-y-0.5 hover:bg-[#bac8a9]"
          >
            Explore your meals <span aria-hidden="true">↓</span>
          </a>

          <div className="mt-10 flex items-center gap-4 text-xs text-[#969b90]">
            <span className="flex -space-x-2">
              <span className="grid size-8 place-items-center rounded-full border-2 border-[#111510] bg-[#6f5140]">
                🍋
              </span>
              <span className="grid size-8 place-items-center rounded-full border-2 border-[#111510] bg-[#354a34]">
                🌿
              </span>
              <span className="grid size-8 place-items-center rounded-full border-2 border-[#111510] bg-[#695b38]">
                🥕
              </span>
            </span>
            <span>Simple ingredients. Memorable meals.</span>
          </div>
        </div>

        <HeroArtwork />
      </section>

      <section
        id="meals"
        className="rounded-t-[2.5rem] border-t border-white/[0.04] bg-[#181d17] px-6 py-14 sm:px-10 sm:py-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 max-w-xl">
            <p className="text-[10px] font-bold tracking-[0.22em] text-[#9ba58f]">
              THE COLLECTION
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
              Meals to make
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#a0a398]">
              Take a peek at the ingredients, or open a meal for the full list.
            </p>
          </div>

          <Suspense fallback={<MealsLoading />}>
            <MealsComponent />
          </Suspense>
        </div>
      </section>

      <footer className="bg-[#181d17] px-6 pb-8 text-center text-xs text-[#777e72] sm:px-10">
        Made for everyday cooking.
      </footer>
    </main>
  );
}
