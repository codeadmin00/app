import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { fetchMarkets, fetchMarketBySlug, getWeeklyJodiChartFromApi } from "@/lib/api";
import JodiChartTable from "@/components/JodiChartTable";

type PageProps = {
  params: Promise<{ market: string }>;
};

export async function generateStaticParams() {
  const markets = await fetchMarkets();
  return markets.map((m: any) => ({ market: m.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { market: slug } = await params;
  const market = await fetchMarketBySlug(slug);
  if (!market) return {};
  return {
    title: `${market.name} Jodi Chart Record | Satta Matka Result`,
    description: `On this page, you will find the most accurate Matka results. You can get a complete ${market.name} Jodi Chart with real-time updates and all historical data.`,
  };
}

export default async function JodiChartPage({ params }: PageProps) {
  const { market: slug } = await params;
  const market = await fetchMarketBySlug(slug);
  if (!market) notFound();

  const [weeks, allMarkets] = await Promise.all([
    getWeeklyJodiChartFromApi(market.slug, 156),
    fetchMarkets(),
  ]);

  return (
    <div style={{ background: "#fc9", padding: "3px", minHeight: "100vh", fontFamily: "Helvetica,sans-serif", textAlign: "center", fontStyle: "italic" }}>
      <div className="panel-container" style={{ margin: "0 auto", background: "#fc9" }}>
        
        {/* Logo */}
        <div style={{ background: "#fc9", padding: "0 10px", display: "block", color: "#fff8f8", marginBottom: "5px", letterSpacing: "1px", fontWeight: 700, border: "3px solid #ff0016", borderRadius: ".75em", textAlign: "center" }}>
          <a href="/" style={{ textDecoration: "none" }}>
            <h1 style={{ color: "#e91e63", fontSize: "clamp(24px, 8vw, 42px)", margin: "10px 0", fontStyle: "italic", fontWeight: "900", textShadow: "2px 2px 0px #fff", wordBreak: "break-word" }}>Dp<span style={{ color: "#000" }}>BOSSX.NET</span></h1>
          </a>
        </div>

        {/* Jodi Chart Table */}
        <JodiChartTable
          title={`${market.name.toUpperCase()} CHART`}
          weeks={weeks}
        />

        {/* SEO Info Box */}
        <div style={{ border: "2px solid purple", background: "#fff", padding: "10px", margin: "10px 2px", textAlign: "left", fontFamily: "Arial, sans-serif", overflowX: "auto" }}>
          <p style={{ fontWeight: 500, fontSize: "12px", padding: 0, margin: 0, fontStyle: "normal" }}>
            DPBoss Services is a top online gaming platform, providing its users with a huge collection of Satta Matka games to play responsibly and safely online. This Satta Matka website is also dedicated to offering them the most reliable, exciting, as well as safest game experience. The betting platform is featured with various protection programs, offering different forms of safety to its users while they gamble the {market.name} game or other Satta Matka games online. With appropriate licenses as well as a complete dedication to users’ safety, this website has been in the gambling industry for years.
          </p>
          <br/>
          
          <h2 style={{ fontWeight: 600, color: "red", textShadow: "0px 0px 1px yellow", padding: 0, margin: "10px 0px 5px 0px", fontSize: "20px", fontStyle: "normal" }}>
            {market.name} Jodi Chart Records Online
          </h2>
          <p style={{ fontWeight: 500, fontSize: "12px", padding: 0, margin: 0, fontStyle: "normal" }}>
            DPBoss Services always devotes itself to catering to the entire gaming needs of its users, whether they are new or existing. One of the reasons for the extreme popularity of this Satta Matka website among all levels of gamblers is that it is committed to operating firmly with the gambling industry’s rules and regulations. The important drivers of this Satta Matka website are the safe and secluded environment as well as the integrity of its products. These initiatives aid the gambling platform considerably in providing its users not only a huge sum of winning money but also an exciting and pleasurable gaming experience.
          </p>
          <br/>

          <h2 style={{ fontWeight: 600, color: "red", textShadow: "0px 0px 1px yellow", padding: 0, margin: "10px 0px 5px 0px", fontSize: "20px", fontStyle: "normal" }}>
            Frequently Asked Questions (FAQs):
          </h2>

          <h3 style={{ fontWeight: 600, color: "#000", fontSize: "16px", margin: 0, padding: "5px 0", textShadow: "none", fontStyle: "normal" }}>
            Q1. Why should I play Kuber on DPBoss Services?
          </h3>
          <p style={{ fontWeight: 500, fontSize: "12px", padding: 0, margin: 0, fontStyle: "normal" }}>
            The key drivers of the Satta Matka website can help you play the game responsibly and safely.
          </p>

          <h3 style={{ fontWeight: 600, color: "#000", fontSize: "16px", margin: 0, padding: "5px 0", textShadow: "none", fontStyle: "normal" }}>
            Q2. What is the principal aim of DPBoss Services?
          </h3>
          <p style={{ fontWeight: 500, fontSize: "12px", padding: 0, margin: 0, fontStyle: "normal" }}>
            The Satta Matka website always aims to provide both novices as well as seasoned gamblers with the best odds not only to earn money online but also to play their games responsibly.
          </p>
        </div>
        
        <br/><br/>
        
        <div style={{ background: "linear-gradient(187deg,#fc9 50%,#ffc387 50%)", border: "2px solid #ff0016", borderStyle: "outset", margin: "0 0 3px 0", lineHeight: "1.4", fontSize: "14px", padding: "4px 10px", color: "#00094d", textShadow: "1px 1px 2px #fff", boxShadow: "0 0 20px 0 rgb(0 0 0 / 40%)", fontStyle: "normal" }}>
          <p style={{ margin: 0, fontSize: "12px", lineHeight: "14px", fontWeight: "bold" }}>
            Hello everyone, I welcome you to our website Dpboss Services, today, in our chart explainer series, we will pick up another very important and useful chart and this is the {market.name} Jodi Chart. As you can guess by the name, it's from the {market.name.split(' ')[0]} market and it's for the games which are played in the daytime and it's a Jodi Chart, even if it's not mentioned in the name. You can identify it by the numbers which are in the Jodi form.
            <br/><br/>
            So, this is a big result card for the {market.name} Market, and there are several results presented here in the form of Jodi. Jodi is a group of two numbers as we have already told you a lot of times in different chart guides. So, here you can see the chart starts from Monday and there are seven columns, it goes through Sunday. So, this market is open on seven days of the week, and it operates on the daytimes of every day.
            <br/><br/>
            First, you can see there are a lot of rows here and there are some data points mentioned in the rows. Now, you can also see some blank rows which are denoted by double stars (asterisks). So, these asterisks indicate that the results are not revealed, they are not drawn, or there could be some problem in the game or the results. So, they mention asterisks, you can ignore those asterisks and you can focus on the numbers only.
            <br/><br/>
            You can understand the market situation by analyzing how frequently there is a winning number after losing numbers. It's a ratio of winning numbers and losing numbers count. This can immediately tell you how good this market is to play the game. You can similarly get familiar with a lot of hidden information here on this chart which are told by these numbers. So, I hope you will use this chart to check your results and also to enhance your understanding of the games and their results.
          </p>
        </div>

        {/* Go To Top Button */}
        <center>
          <div id="bottom"></div>
          <a href="#top" style={{ backgroundColor: "#a0d5ff", color: "#220c82", padding: "10px 30px", fontSize: "18px", margin: "5px 0px 5px 0px", border: "2px solid #0000005c", borderRadius: "6px", fontWeight: 800, textDecoration: "none", textShadow: "1px 1px #00bcd4", boxShadow: "0 8px 10px 0 rgba(0,0,0,.2), 0 6px 8px 0 rgba(0,0,0,.19)", display: "inline-block" }}>
            Go to Top
          </a>
        </center>

        {/* SATTA MATKA JODI CHART */}
        <div style={{ border: "2px solid #003c6c", margin: "10px 0", background: "#fff", fontStyle: "normal" }}>
          <div style={{ background: "#024c88", color: "#fff", padding: "5px 10px 3px", fontSize: "24px", fontWeight: "bold", textAlign: "center", borderTopLeftRadius: "7px" }}>
            SATTA MATKA JODI CHART
          </div>
          {allMarkets.map((m: any) => (
            <div key={m.slug} style={{ borderBottom: "2px solid #024c88", padding: "5px 7px 4px", textAlign: "center" }}>
              <a href={`/jodi-chart-record/${m.slug}`} style={{ color: "#003c6c", fontWeight: "bold", fontSize: "22px", textDecoration: "none" }}>{m.name} Chart</a>
            </div>
          ))}
        </div>

        {/* MATKA PANEL CHART */}
        <div style={{ border: "2px solid #003c6c", margin: "10px 0", background: "#fff", fontStyle: "normal" }}>
          <div style={{ background: "#024c88", color: "#fff", padding: "5px 10px 3px", fontSize: "24px", fontWeight: "bold", textAlign: "center", borderTopLeftRadius: "7px" }}>
            MATKA PANEL CHART
          </div>
          {allMarkets.map((m: any) => (
            <div key={m.slug} style={{ borderBottom: "2px solid #024c88", padding: "5px 7px 4px", textAlign: "center" }}>
              <a href={`/panel-chart-record/${m.slug}`} style={{ color: "#003c6c", fontWeight: "bold", fontSize: "22px", textDecoration: "none" }}>{m.name} Panel Chart</a>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ border: "4px groove purple", background: "#fff", padding: "10px", margin: "3px", textAlign: "left", fontStyle: "normal", color: "red", fontWeight: "bold", fontSize: "25px", textShadow: "1px 1px gold" }}>
          <div style={{ borderBottom: "2px solid #b2ddff", paddingBottom: "10px", marginBottom: "10px" }}>
            <a href="https://dpboss.tax" style={{ textDecoration: "none", fontSize: "35px", textTransform: "uppercase", color: "#007bff", textShadow: "none" }}>dpboss.tax</a>
          </div>
          <p style={{ margin: "10px 0", lineHeight: "35px", fontSize: "25px" }}>
            All Rights Reseved®<br/>
            (1998-2026)<br/>
            Contact (Astrologer-<span style={{ color: "#3366ff" }}>Dpboss</span>)
          </p>
        </div>

        {/* Global Styles */}
        <style dangerouslySetInnerHTML={{__html: `
          .panel-container { width: 100%; max-width: 800px; }
          @media only screen and (max-width:770px) {
            .panel-container { width: 95% !important; margin: 0 auto !important; }
          }
          @media only screen and (max-width:500px) {
            .panel-container { width: 100% !important; }
          }
        `}} />
      </div>
    </div>
  );
}
