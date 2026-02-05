import Features from "../components/Features"
import Benefits from "../components/Benefits"
import Footer from "../components/Footer"
import Header from "../components/Header/Header"
import Hero from "../components/Hero"
import Plans from "../components/Plans"
import WhatsappButton from "../components/WhatsappButton/WhatsappButton"
import { Testimonials } from "../components/Testimonials/Testimonials"

export default function Home() {


    return (
        <>
        <Header/>
            <section id="inicio">
                <Hero />
            </section>

            <section id="sobre">
                <Features />
            </section>
           <Benefits/>

            <section id="planos">
                <Plans />
            </section>
            <Testimonials/>
            <Footer />
            <WhatsappButton />

        </>
    )
}