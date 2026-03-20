import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEOHead title="About Us - RT Airdrops" description="Learn about RT Airdrops, your trusted source for verified cryptocurrency airdrop opportunities." url="/about" />
      <Header />
      <main className="pt-20 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              About RT Airdrops
            </h1>
            <p className="text-muted-foreground text-lg">
              Your trusted source for crypto airdrop opportunities
            </p>
          </div>

          <div className="glass-card rounded-2xl p-8 md:p-12 border border-white/10">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Who We Are</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                RT Airdrops is a crypto airdrop platform built for anyone who wants to
                make the most of free token opportunities — whether you've been in crypto
                for years or just getting started.
              </p>
              <p className="text-gray-300 leading-relaxed">
                We do the legwork: researching projects, checking team credibility,
                tracking funding, and cutting through the noise so you don't have to.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">What We Do</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                We research and verify airdrop opportunities before they ever appear on
                the site. Each listing comes with step-by-step participation guides,
                project background, and funding information so you can make an informed
                decision fast.
              </p>
              <p className="text-gray-300 leading-relaxed">
                We also keep an eye on upcoming rounds and alert our community when
                something genuinely worth your time surfaces.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Why Take Our Word For It</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                We've been covering airdrops since 2021. In that time, we've turned down
                far more projects than we've listed — low-quality teams, shaky tokenomics,
                and outright scams don't make the cut here.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Every project we feature gets checked for team credibility, funding backing,
                and real utility. That's not a policy statement, it's just how we've
                operated from day one.
              </p>
            </section>

            <section className="pt-8 border-t border-white/10">
              <h2 className="text-2xl font-bold text-white mb-4">Get in Touch</h2>
              <p className="text-gray-300 mb-4">
                Know of an airdrop we should look at, or have a question? Reach out —
                we read everything.
              </p>
              <Link
                to="/contact"
                className="inline-block px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition-all text-white"
              >
                Contact Us
              </Link>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
