import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEOHead title="About Us - RT Airdrops" description="Learn about RT Airdrops, your trusted source for verified cryptocurrency airdrop opportunities." />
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

          <div className="glass-card rounded-2xl p-8 md:p-12 border border-white/10 space-y-10">
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">Who We Are</h2>
              <p className="text-muted-foreground leading-relaxed">
                RT Airdrops is a dedicated platform that helps crypto enthusiasts
                discover and participate in legitimate cryptocurrency airdrops.
                We curate high-quality opportunities from verified projects, saving
                you time and helping you maximize your crypto earnings.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                We believe everyone should have access to free cryptocurrency
                opportunities. Our mission is to democratize access to airdrops
                by providing clear, actionable information about the best
                opportunities in the crypto space.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">What We Do</h2>
              <ul className="space-y-3">
                {[
                  "Research and verify legitimate airdrop opportunities",
                  "Provide step-by-step guides for participation",
                  "Track funding rounds and project backers",
                  "Alert our community about high-value opportunities",
                  "Create educational content about crypto and airdrops",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <span className="text-primary font-bold mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">Why Trust Us</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We've been covering crypto airdrops since 2021, helping thousands
                of users earn free cryptocurrency. Our team carefully vets each
                opportunity to ensure legitimacy and value.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We never promote scams or low-quality projects. Every airdrop we
                feature is researched for project viability, team credibility,
                and funding backing.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">Get in Touch</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Have questions or want to suggest an airdrop? We'd love to hear from you.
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
