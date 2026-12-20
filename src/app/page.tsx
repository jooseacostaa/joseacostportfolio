import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import About from "@/components/sections/About";
import Footer from "@/components/layout/Footer";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
    title: "José Acosta — Software Developer",
    description: "Selected web and software projects by José Acosta, a developer based in the Canary Islands, Spain. Explore my work, skills and contact details.",
    path: "/",
    image: {
        url: "/portfolio.png",
        width: 1200,
        height: 630,
        alt: "José Acosta — Software Developer",
    },
});

export default function Home() {
    return (

        <main>

            <Hero />
            <Projects />
            <About />
            <Footer />

        </main>

    );
}
