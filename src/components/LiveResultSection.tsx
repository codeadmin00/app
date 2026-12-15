"use client";

import React, { useState } from "react";
import { getLiveResultAction } from "@/lib/actions";

export default function LiveResultSection({ markets, initialResults }: { markets: any[], initialResults: any[] }) {
  // Store the formatted result string for each market by slug
  const [liveData, setLiveData] = useState<Record<string, { result: string, loading: boolean }>>(() => {
    const initialState: Record<string, { result: string, loading: boolean }> = {};
    markets.forEach(market => {
      const todayRes = initialResults.find(r => r.marketId === market.id);
      if (todayRes) {
        initialState[market.slug] = {
          result: `${todayRes.patti || "***"}-${todayRes.jodi || "**"}-${todayRes.panel || "***"}`,
          loading: false
        };
      } else {
        initialState[market.slug] = { result: "***-**-***", loading: false };
      }
    });
    return initialState;
  });

  const refresh = async (slug: string) => {
    // Set loading true for this specific market
    setLiveData(prev => ({ ...prev, [slug]: { ...prev[slug], loading: true } }));
    
    try {
      const newResult = await getLiveResultAction(slug);
      setLiveData(prev => ({ ...prev, [slug]: { result: newResult, loading: false } }));
    } catch (e) {
      console.error(e);
      setLiveData(prev => ({ ...prev, [slug]: { result: "***-**-***", loading: false } }));
    }
  };

  return (
    <div className="liv-rslt">
      <h4>👇 LIVE RESULT 👇</h4>
      <div className="lv-mc">
        Sabse Tezz Live Result Yahi Milega
        
        {markets.map((market) => {
          const state = liveData[market.slug] || { result: "***-**-***", loading: false };

          return (
            <React.Fragment key={market.slug}>
              <span className="h8">{market.name.toUpperCase()}</span>
              {state.loading ? (
                <>
                  <span className="h9">Loading...</span>
                  <span className="e-sprg">खबर लाइन चालू है</span>
                </>
              ) : (
                <span className="h9">{state.result}</span>
              )}
              <button 
                type="button" 
                onClick={() => refresh(market.slug)}
                disabled={state.loading}
                style={{ opacity: state.loading ? 0.7 : 1, cursor: state.loading ? "not-allowed" : "pointer" }}
              >
                {state.loading ? "Refreshing..." : "Refresh"}
              </button>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
