import { notFound } from "next/navigation";
import type { Metadata } from "next";
import InfoBox from "@/components/InfoBox";
import LiveResultCard from "@/components/LiveResultCard";
import PanelChartTable from "@/components/PanelChartTable";
import DpbossJodiChartList from "@/components/dpboss/DpbossJodiChartList";
import { fetchMarkets, fetchMarketBySlug, getWeeklyPanelChartFromApi } from "@/lib/api";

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
    title: `${market.name} Panel Chart | Daily Panel History`,
    description: `Check the latest ${market.name} Panel Chart with historical panel records, previous results, archived data, and organized panel history for easy reference.`,
  };
}

export default async function PanelChartPage({ params }: PageProps) {
  const { market: slug } = await params;
  const market = await fetchMarketBySlug(slug);
  if (!market) notFound();

  const [weeks, allMarkets] = await Promise.all([
    getWeeklyPanelChartFromApi(market.slug, 156),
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

        {/* Title */}
        <div style={{ background: "linear-gradient(to bottom, #4d60c6, #3f51b5)", color: "#fff", padding: "5px 10px", border: "2px solid #fff", borderRadius: "8px", textAlign: "center", textTransform: "uppercase", fontWeight: "bold", fontSize: "20px", textShadow: "1px 1px 2px #000", marginBottom: "5px" }}>
          {market.name.toUpperCase()} PANEL CHART
        </div>

        {/* SEO Text Box */}
        <div style={{ background: "linear-gradient(187deg,#fc9 50%,#ffc387 50%)", border: "2px outset #ff0016", marginBottom: "3px", lineHeight: "1.4", fontSize: "14px", padding: "4px 10px", color: "#00094d", textShadow: "1px 1px 2px #fff", boxShadow: "0 0 20px 0 rgb(0 0 0 / 40%)" }}>
          <h2 style={{ fontSize: "16px", margin: "0 0 5px 0", color: "#001699", textShadow: "1px 1px 2px #fff", fontWeight: "bold" }}>
            {market.name.toUpperCase()} PANEL RESULT CHART RECORDS
          </h2>
          <p style={{ margin: 0, fontSize: "13px", lineHeight: "16px", color: "#003db6", fontWeight: "bold" }}>
            Dpboss {market.name.toUpperCase()} panel chart, {market.name.toUpperCase()} panel chart, old {market.name.toUpperCase()} panel chart, {market.name.toUpperCase()} pana patti chart, {market.name.toUpperCase()} penel chart, {market.name.toUpperCase()} panel chart, {market.name.toUpperCase()} penal chart, dpboss {market.name.toUpperCase()}, {market.name.toUpperCase()} panel record, {market.name.toUpperCase()} penal record, {market.name.toUpperCase()} panel chart 2015, {market.name.toUpperCase()} panel chart 2012, {market.name.toUpperCase()} panel chart 2012 to 2014, {market.name.toUpperCase()} final ank, {market.name.toUpperCase()} panel chart.co, {market.name.toUpperCase()} panel chart matka, {market.name.toUpperCase()} panel chart book, {market.name.toUpperCase()} matka chart, matka panel chart {market.name.toUpperCase()}, matka {market.name.toUpperCase()} chart, satta {market.name.toUpperCase()} chart panel, {market.name.toUpperCase()} state chart, {market.name.toUpperCase()} chart result, डीपी बॉस, सट्टा चार्ट, सट्टा मटका पैनल चार्ट, सट्टा मटका पैनल चार्ट, कल्याण मॉर्निंग मटका पैनल चार्ट, सट्टा मटका कल्याण मॉर्निंग चार्ट पैनल, कल्याण मॉर्निंग सट्टा चार्ट, कल्याण मॉर्निंग पैनल चार्ट
          </p>
        </div>

        {/* Top Result Card */}
        <LiveResultCard marketSlug={market.slug} marketName={market.name} />

        {/* Go To Bottom Button */}
        <center>
          <div id="top"></div>
          <a href="#bottom" style={{ backgroundColor: "#a0d5ff", color: "#220c82", padding: "10px 30px", fontSize: "18px", margin: "5px 0px 5px 0px", border: "2px solid #0000005c", borderRadius: "6px", fontWeight: 800, textDecoration: "none", textShadow: "1px 1px #00bcd4", boxShadow: "0 8px 10px 0 rgba(0,0,0,.2), 0 6px 8px 0 rgba(0,0,0,.19)", display: "inline-block" }}>
            Go to Bottom
          </a>
        </center>
        
        {/* Table */}
        <PanelChartTable
          title={`${market.name.toUpperCase()} MATKA PANEL RECORD 2023 - 2026`}
          weeks={weeks}
        />

        {/* Bottom Result Card */}
        <LiveResultCard marketSlug={market.slug} marketName={market.name} />

        {/* Go To Top Button */}
        <center>
          <div id="bottom"></div>
          <a href="#top" style={{ backgroundColor: "#a0d5ff", color: "#220c82", padding: "10px 30px", fontSize: "18px", margin: "5px 0px 5px 0px", border: "2px solid #0000005c", borderRadius: "6px", fontWeight: 800, textDecoration: "none", textShadow: "1px 1px #00bcd4", boxShadow: "0 8px 10px 0 rgba(0,0,0,.2), 0 6px 8px 0 rgba(0,0,0,.19)", display: "inline-block" }}>
            Go to Top
          </a>
        </center>

        {/* SEO Info Box */}
        <div style={{ border: "2px solid purple", background: "#fff", padding: "15px", margin: "10px 0", textAlign: "left", fontFamily: "Arial, sans-serif" }}>
          <p style={{ color: "#000", fontSize: "14px", lineHeight: "1.4", margin: "0 0 15px 0", fontStyle: "normal" }}>
            DPBoss Services takes pride in being a leading provider of accurate and up-to-date {market.name} Panel Chart Records, catering to the specific needs of the Satta Matka community. Our commitment to transparency and reliability has positioned DPBoss Services as a trusted source for enthusiasts seeking comprehensive chart records for their gameplay.
          </p>
          
          <h2 style={{ color: "#ff0000", fontSize: "24px", fontWeight: "bold", margin: "0 0 10px 0", fontStyle: "normal" }}>
            Get {market.name} Panel Chart Records
          </h2>
          <p style={{ color: "#000", fontSize: "14px", lineHeight: "1.4", margin: "0 0 20px 0", fontStyle: "normal" }}>
            Our {market.name} Panel Chart Records are meticulously curated, offering users the latest and most precise information essential for strategic gameplay in the world of Satta Matka. Whether you're an experienced player or a newcomer, our charts serve as a valuable tool for making informed decisions and adapting to the dynamic nature of the game. DPBoss Services is dedicated to delivering real-time updates, ensuring that users have access to accurate data to enhance their Satta Matka experience.
          </p>

          <h2 style={{ color: "#ff0000", fontSize: "24px", fontWeight: "bold", margin: "0 0 15px 0", fontStyle: "normal" }}>
            Frequently Asked Questions (FAQ) for {market.name} Panel ChartRecords:
          </h2>

          <h3 style={{ color: "#000", fontSize: "18px", fontWeight: "bold", margin: "0 0 5px 0", fontStyle: "normal" }}>
            Q1. How often are the {market.name} Panel Chart Records updated?
          </h3>
          <p style={{ color: "#000", fontSize: "14px", lineHeight: "1.4", margin: "0 0 15px 0", fontStyle: "normal" }}>
            DPBoss Services recognizes the significance of timely information in the Satta Matka domain. The {market.name} Panel Chart Records undergo regular updates to reflect the latest outcomes and trends. Our commitment to frequent updates ensures that users have access to the most accurate and current data, empowering them to make informed choices in their Satta Matka gameplay.
          </p>

          <h3 style={{ color: "#000", fontSize: "18px", fontWeight: "bold", margin: "0 0 5px 0", fontStyle: "normal" }}>
            Q2. Can I trust the information provided in {market.name} Panel Chart Records?
          </h3>
          <p style={{ color: "#000", fontSize: "14px", lineHeight: "1.4", margin: "0 0 0 0", fontStyle: "normal" }}>
            Absolutely. Trust and reliability are paramount at DPBoss Services. Our dedicated team employs rigorous verification processes to ensure the authenticity of the {market.name} Panel Chart Records. Users can confidently trust the accuracy of the information provided, as we uphold transparency and deliver
          </p>
        </div>

        {/* SATTA MATKA JODI CHART */}
        <div style={{ border: "2px solid purple", margin: "10px 0", background: "#fff", fontStyle: "normal" }}>
          <div style={{ background: "#0055a4", color: "#fff", padding: "8px", fontSize: "22px", fontWeight: "bold", textAlign: "center" }}>
            SATTA MATKA JODI CHART
          </div>
          {allMarkets.map((m: any) => (
            <div key={m.slug} style={{ borderBottom: "1px solid #0055a4", padding: "6px", textAlign: "center" }}>
              <a href={`/jodi-chart-record/${m.slug}`} style={{ color: "#00478e", fontWeight: "bold", fontSize: "20px", textDecoration: "none" }}>{m.name} Chart</a>
            </div>
          ))}
        </div>

        {/* MATKA PANEL CHART */}
        <div style={{ border: "2px solid purple", margin: "10px 0", background: "#fff", fontStyle: "normal" }}>
          <div style={{ background: "#0055a4", color: "#fff", padding: "8px", fontSize: "22px", fontWeight: "bold", textAlign: "center" }}>
            MATKA PANEL CHART
          </div>
          {allMarkets.map((m: any) => (
            <div key={m.slug} style={{ borderBottom: "1px solid #0055a4", padding: "6px", textAlign: "center" }}>
              <a href={`/panel-chart-record/${m.slug}`} style={{ color: "#00478e", fontWeight: "bold", fontSize: "20px", textDecoration: "none" }}>{m.name} Panel Chart</a>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ border: "2px solid purple", background: "#fff", padding: "10px", margin: "10px 0", textAlign: "left", fontStyle: "normal" }}>
          <div style={{ fontSize: "36px", fontWeight: "bold", color: "#0080ff", textShadow: "1px 1px yellow", marginBottom: "15px" }}>
            DPBOSS.TAX
          </div>
          <div style={{ color: "red", fontSize: "14px", fontWeight: "bold", marginBottom: "15px" }}>
            All Rights Reseved®<br/><br/>(1998-2026)
          </div>
          <div style={{ color: "red", fontSize: "14px", fontWeight: "bold" }}>
            Contact (Astrologer-<span style={{ color: "#0080ff" }}>Dpboss</span>)
          </div>
        </div>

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
