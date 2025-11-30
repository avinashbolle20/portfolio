import React, { useEffect, useState } from "react";
import { parseNAVFromExcel } from "../utils/parseExcel";
import TrailingReturnsTable from "../components/TrailingReturnsTable";
import {
  computeEquity,
  computeDrawdown,
  computeMonthlyReturns,
  computeTrailingReturns
} from "../utils/dataUtils";

import ReturnTable from "../components/ReturnTable";
import EquityCurve from "../components/EquityCurve";
import DrawdownChart from "../components/DrawdownChart";

export default function Portfolio() {
  const [navData, setNavData] = useState([]);
  const [monthlyReturns, setMonthlyReturns] = useState([]);
  const [drawdown, setDrawdown] = useState([]);
  const [trailing, setTrailing] = useState({});
  const [loading, setLoading] = useState(true);

  

  useEffect(() => {
    async function load() {
      const nav = await parseNAVFromExcel();
      setNavData(nav);
      setMonthlyReturns(computeMonthlyReturns(nav));
      setDrawdown(computeDrawdown(nav));
      setTrailing(computeTrailingReturns(nav));
      setLoading(false);
    }
    load();
  }, []);

  if (loading) return <div className="card">Loading...</div>;

  return (
    <div>
      <h1 className="porth1">Portfolio</h1>

      <div className="card-row">
        <div className="card small-card">
          <div className="label">Trailing Returns</div>
          <div className="value">{trailing["1Y"]}% (1Y)</div>
          <div className="sub">YTD: {trailing["YTD"]}%</div>
        </div>

       <div className="card big-card overview-card">
            <a href="#equity-section" className="no-link-style">
                <div className="overview-title">Portfolio Overview</div>
                <div className="overview-sub">Equity curve & Drawdown</div>
            </a>
        </div>
      </div>    

      <TrailingReturnsTable trailing={trailing} />
      <ReturnTable monthlyReturns={monthlyReturns} />
      <div id="equity-section">
        <EquityCurve data={computeEquity(navData)} />
        <DrawdownChart data={drawdown} />
      </div>
    </div>
  );
}
