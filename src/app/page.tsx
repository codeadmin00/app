import PageBanner from "@/components/PageBanner";
import LuckyNumberBox from "@/components/LuckyNumberBox";
import LiveResultSection from "@/components/LiveResultSection";
import PromoBox from "@/components/dpboss/PromoBox";
import SeoKeywordsBox from "@/components/dpboss/SeoKeywordsBox";
import FastResultHeader from "@/components/dpboss/FastResultHeader";
import MarketList from "@/components/dpboss/MarketList";
import StarlineSection from "@/components/dpboss/StarlineSection";
import DpbossSpecialGameZone from "@/components/dpboss/DpbossSpecialGameZone";
import AajKyaPassHuaBox from "@/components/dpboss/AajKyaPassHuaBox";
import WeeklyCharts from "@/components/dpboss/WeeklyCharts";
import FreeGameZone from "@/components/dpboss/FreeGameZone";
import DpbossJodiChart from "@/components/dpboss/DpbossJodiChart";
import DpbossJodiChartList from "@/components/dpboss/DpbossJodiChartList";
import DpbossPanelChartList from "@/components/dpboss/DpbossPanelChartList";
import DpbossFooterContent from "@/components/dpboss/DpbossFooterContent";
import DpbossFinalFooter from "@/components/dpboss/DpbossFinalFooter";
import { fetchMarkets, fetchTodayResults } from "@/lib/api";

export default async function Home() {
  const [allMarkets, todayResults] = await Promise.all([
    fetchMarkets(),
    fetchTodayResults(),
  ]);

  return (
    <div className="w-[98%] max-w-[1200px] mx-auto py-1 flex flex-col gap-1 pb-16">
      <PageBanner title="DPBOSS" />

      <LuckyNumberBox
        labels={["Sunday Bazar", "City Bazar Day", "City Bazar Night"]}
      />

      <div style={{ background: '#fff8dc', border: '2px solid #f0b400', borderRadius: '14px', padding: '8px 8px', margin: '0px 0px 4px 0px', textAlign: 'center', boxShadow: '0 2px 8px rgba(180,130,0,.15)' }}>
        <div style={{ fontSize: '18px', fontWeight: 800, color: '#9a6500', lineHeight: '24px' }}>
          dY" DPBoss WhatsApp Channel
        </div>
        <div style={{ fontSize: '15px', fontWeight: 700, color: '#4a3a00', lineHeight: '21px', margin: '2px 0 7px' }}>
          dYZ_ Kalyan Fix Jodi       ?  . -? Join    O. ,
        </div>
        <a href="https://whatsapp.com/channel/0029VbCH7KEGpLHN8giIeL2F" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', background: '#f0a900', color: '#fff', padding: '7px 22px', borderRadius: '20px', textDecoration: 'none', fontSize: '15px', fontWeight: 800, lineHeight: '20px', boxShadow: '0 2px 5px rgba(180,120,0,.25)' }}>
          dY" Join Now
        </a>
      </div>

      <LiveResultSection markets={allMarkets} initialResults={todayResults} />

      {/* Sections Refactored from dpboss_body.html */}
      <PromoBox />
      <SeoKeywordsBox />
      <FastResultHeader />
      <MarketList />
      <StarlineSection />
      <DpbossSpecialGameZone />
      <AajKyaPassHuaBox />
      <WeeklyCharts />
      <FreeGameZone />
      <DpbossJodiChart />
      <DpbossJodiChartList />
      <DpbossPanelChartList />
      <DpbossFooterContent />
      <DpbossFinalFooter />
    </div>
  );
}
