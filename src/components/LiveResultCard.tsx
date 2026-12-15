"use client";

import { useState, useEffect } from "react";
import { getLiveResultAction } from "@/lib/actions";

export default function LiveResultCard({
  marketSlug,
  marketName,
}: {
  marketSlug: string;
  marketName: string;
}) {
  const [resultStr, setResultStr] = useState("***-**-***");
  const [loading, setLoading] = useState(false);

  const handleRefresh = async () => {
    setLoading(true);
    try {
      const liveData = await getLiveResultAction(marketSlug);
      setResultStr(liveData);
    } catch (e) {
      console.error(e);
      setResultStr("***-**-***");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleRefresh();
  }, [marketSlug]);

  return (
    <div style={{ margin: "6px 2px", lineHeight: "1.4", fontSize: "14px", padding: "4px 10px", color: "#00094d", textShadow: "1px 1px 2px #fff", boxShadow: "0 0 20px 0 rgb(0 0 0 / 40%)", border: "1px solid black", background: "#fc9", borderRadius: "10px" }}>
      <div style={{ fontSize: "22px", color: "#00094d", textShadow: "1px 1px 2px #fff", fontWeight: "bold" }}>
        {marketName.toUpperCase()}
      </div>
      <div style={{ color: "#880e4f", textShadow: "1px 1px 2px #ffe2c6", fontSize: "21px", fontWeight: "bold" }}>
        {loading ? "Loading..." : resultStr}
      </div>
      <button 
        onClick={handleRefresh}
        disabled={loading}
        style={{ border: "1px solid #e6e6e6", background: "#522f92", color: "#fff", padding: "5px 7px", fontSize: "14px", margin: "5px 0", display: "inline-block", cursor: loading ? "not-allowed" : "pointer", textShadow: "none", borderRadius: "4px", fontWeight: "bold", opacity: loading ? 0.7 : 1 }}
      >
        {loading ? "Refreshing..." : "Refresh Result"}
      </button>
    </div>
  );
}
