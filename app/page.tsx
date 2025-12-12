import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Services } from '@/components/Services'
import { WhyChooseUs } from '@/components/WhyChooseUs'
import { ContactForm } from '@/components/ContactForm'
import { Footer } from '@/components/Footer'
import { LocalBusinessSchema } from '@/components/LocalBusinessSchema'

export default function Home() {
  return (
    <>
      <LocalBusinessSchema />
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
