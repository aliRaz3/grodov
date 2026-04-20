import Head from 'next/head'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Ticker from '../components/Ticker'
import Services from '../components/Services'
import Benefits from '../components/Benefits'
import HowItWorks from '../components/HowItWorks'
import Comparison from '../components/Comparison'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import Contact from '../components/Contact'
import CTA from '../components/CTA'
import Footer from '../components/Footer'
import FloatingTelegram from '../components/FloatingTelegram'

export default function Home() {
  return (
    <>
      <Head>
        <title>Grodov | Whitelisted Meta Agency Ad Accounts</title>
        <meta
          name="description"
          content="Grodov provides premium whitelisted Meta agency ad accounts with unlimited spend, instant approvals, ban protection, and 24/7 expert support."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Grodov | Whitelisted Meta Agency Ad Accounts" />
        <meta
          property="og:description"
          content="Scale your Meta ads without restrictions. Platinum HIVA accounts, no bans, unlimited spend."
        />
        <meta property="og:url" content="https://grodov.com" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <Services />
        <Benefits />
        <HowItWorks />
        <Comparison />
        <Testimonials />
        <Contact />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <FloatingTelegram />
    </>
  )
}
