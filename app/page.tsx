import { DemoForm } from "@/components/demo-form"
import { Programmes } from "@/components/programmes"

const NAV = [
  ["Programmes", "#programs"],
  ["How it works", "#experience"],
  ["Check a certificate", "#verify"],
  ["Contact", "#contact"],
]

const STEPS = [
  ["Choose a programme", "Compare length, level and tools, then ask us which one fits what you already know."],
  ["Work through it", "Each programme runs for a fixed number of weeks and covers five core tools."],
  ["Finish with a certificate", "Every certificate has an ID, so an employer can check that it is genuine."],
]

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-rule bg-sheet">
        <div className="wrap flex h-16 items-center justify-between gap-6">
          <a href="#home" className="text-lg font-semibold">
            Inlighn Tech
          </a>
          <nav aria-label="Main" className="hidden gap-7 text-[15px] text-ink-soft md:flex">
            {NAV.map(([label, href]) => (
              <a key={href} href={href} className="transition-colors duration-150 hover:text-ink">
                {label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="inline-flex h-10 items-center rounded-lg bg-green px-4 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-green-dark md:hidden">
            Contact
          </a>
        </div>
      </header>

      <main id="home">
        <section className="wrap pb-12 pt-14 md:pb-14 md:pt-20">
          <h1 className="max-w-3xl text-[40px] leading-[1.06] tracking-[-0.02em] sm:text-6xl">
            Tech internships you can plan your semester around
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink-soft">
            Four programmes, each with a set length, a level and the tools you will use. Pick one to see what is inside.
          </p>
        </section>

        <section id="programs" className="wrap pb-20 md:pb-28">
          <h2 className="sr-only">Programmes</h2>
          <Programmes />
        </section>

        <section id="experience" className="border-y border-rule bg-white">
          <div className="wrap py-20 md:py-28">
            <h2 className="text-3xl tracking-[-0.01em] md:text-[40px]">From first week to certificate</h2>
            <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
              {STEPS.map(([title, text], i) => (
                <li key={title} className="border-t-2 border-green pt-5">
                  <h3 className="text-xl">
                    {i + 1}. {title}
                  </h3>
                  <p className="mt-2 text-ink-soft">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="verify" className="wrap grid gap-10 py-20 md:grid-cols-2 md:py-28">
          <div>
            <h2 className="text-3xl tracking-[-0.01em] md:text-[40px]">Check a certificate</h2>
            <p className="mt-4 max-w-md text-lg text-ink-soft">
              Hiring one of our interns? Enter the ID printed at the bottom of their certificate.
            </p>
          </div>
          <DemoForm action="Check certificate" notice="This demo is not connected to certificate records, so nothing was checked.">
            <label className="grid gap-2 text-sm text-ink-soft">
              Certificate ID
              <input className="field" name="certificate" autoComplete="off" required />
            </label>
          </DemoForm>
        </section>

        <section id="contact" className="border-t border-rule bg-white">
          <div className="wrap grid gap-10 py-20 md:grid-cols-2 md:py-28">
            <div>
              <h2 className="text-3xl tracking-[-0.01em] md:text-[40px]">Not sure which one fits?</h2>
              <p className="mt-4 max-w-md text-lg text-ink-soft">
                Tell us what you have built or studied so far, and we will suggest a programme to start with.
              </p>
            </div>
            <DemoForm action="Send" notice="This is a demo site, so your message was not sent.">
              <label className="grid gap-2 text-sm text-ink-soft">
                Name
                <input className="field" name="name" autoComplete="name" required />
              </label>
              <label className="grid gap-2 text-sm text-ink-soft">
                Email
                <input className="field" name="email" type="email" autoComplete="email" required />
              </label>
              <label className="grid gap-2 text-sm text-ink-soft">
                Your background
                <textarea className="field h-28 py-3" name="message" required />
              </label>
            </DemoForm>
          </div>
        </section>
      </main>

      <footer className="border-t border-rule">
        <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 py-8 text-sm text-ink-soft">
          <p>A demo site. The forms are not connected to anything.</p>
          <p>
            Built by{" "}
            <a className="text-ink underline underline-offset-4" href="https://github.com/kaz004">
              Kavyansh Singh
            </a>
          </p>
        </div>
      </footer>
    </>
  )
}
