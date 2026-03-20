import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

export default function Disclaimer() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEOHead title="Disclaimer - RT Airdrops" description="Read the RT Airdrops disclaimer regarding cryptocurrency airdrops and financial information." url="/disclaimer" />
      <Header />
      <main className="pt-20 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Disclaimer</h1>
            <p className="text-muted-foreground">Last updated: March 7, 2026</p>
          </div>

          <div className="glass-card rounded-2xl p-8 md:p-12 border border-white/10">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">General Information</h2>
              <p className="text-gray-300 leading-relaxed">
                The content on RT Airdrops is for general informational purposes only. We do our best to keep it accurate, but we can't guarantee it's complete or error-free.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Not Financial Advice</h2>
              <p className="text-gray-300 leading-relaxed">
                Nothing here is financial advice. If you're thinking about investing in cryptocurrency, talk to a qualified financial advisor first. Do your own research before putting any money in.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Cryptocurrency Risks</h2>
              <p className="text-gray-300 leading-relaxed">
                Airdrops and crypto projects carry real risk. You could lose access to your funds, fall victim to a scam, run into technical failures, or end up with tokens that are worth nothing. Some projects may also be illegal in your country. Go in knowing that.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Third-Party Links</h2>
              <p className="text-gray-300 leading-relaxed">
                We link to outside websites and projects we don't control. We're not responsible for what's on those sites, how they handle your data, or what happens if you use them.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">No Guarantees</h2>
              <p className="text-gray-300 leading-relaxed">
                We don't guarantee that any airdrop listed here will actually distribute tokens, that any project will succeed, or that any token will hold value. What happened before says nothing about what happens next.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Do Your Own Research</h2>
              <p className="text-gray-300 leading-relaxed">
                Before joining any airdrop, check whether the project is legitimate. Read its whitepaper, look into the team behind it, and make sure you understand what you're signing up for. Only risk what you can afford to lose entirely.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Limitation of Liability</h2>
              <p className="text-gray-300 leading-relaxed">
                RT Airdrops and its operators are not liable for any losses, damages, or claims that result from your use of this site or your participation in any listed airdrop. This applies to all types of damages, direct or indirect.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Changes</h2>
              <p className="text-gray-300 leading-relaxed">
                This disclaimer can be updated at any time. Using the site after an update means you accept the new terms.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
