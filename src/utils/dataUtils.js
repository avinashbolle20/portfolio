import { format } from "date-fns";


export function computeEquity(navData) {
  return navData.map(d => ({ date: d.date, nav: d.nav }));
}


export function computeDrawdown(navData) {
  let peak = -Infinity;
  return navData.map(d => {
    peak = Math.max(peak, d.nav);
    const dd = peak > 0 ? (d.nav - peak) / peak : 0;
    return { date: d.date, dd };
  });
}


export function computeMonthlyReturns(navData) {
  const lastOfMonth = {};
  for (const d of navData) {
    const key = `${d.date.getFullYear()}-${(d.date.getMonth()+1).toString().padStart(2,"0")}`;
    lastOfMonth[key] = d.nav; 
  }

  const years = {};
  for (const key of Object.keys(lastOfMonth)) {
    const [y, m] = key.split("-");
    if (!years[y]) years[y] = {};
    years[y][Number(m)-1] = lastOfMonth[key];
  }

  
  const sortedYears = Object.keys(years).map(Number).sort((a,b)=>a-b);
  const result = [];
  for (let i=0;i<sortedYears.length;i++) {
    const y = String(sortedYears[i]);
    const months = [];
    for (let m=0;m<12;m++) months.push(null);

    for (let m=0;m<12;m++) {
      const thisNav = years[y] ? years[y][m] : undefined;
      if (thisNav === undefined) continue;
      let prevNav = undefined;

      if (m-1 >= 0 && years[y] && years[y][m-1] !== undefined) prevNav = years[y][m-1];
      else if (m-1 < 0 && sortedYears.includes(Number(y)-1)) {
        const py = String(Number(y)-1);
        if (years[py] && years[py][11] !== undefined) prevNav = years[py][11];
      }
      if (prevNav !== undefined && prevNav !== 0) {
        const ret = (thisNav / prevNav - 1) * 100;
        months[m] = Number(ret.toFixed(2));
      } else {
        months[m] = null;
      }
    }
    result.push({ year: Number(y), months });
  }
  result.sort((a,b)=>b.year - a.year);
  return result;
}


export function computeTrailingReturns(navData) {
  if (!navData || navData.length === 0) return {};

  const last = navData[navData.length - 1];
  const lastDate = last.date;
  const msInDay = 24 * 60 * 60 * 1000;

  const findClosestIndex = (target) => {
    for (let i = navData.length - 1; i >= 0; i--) {
      if (navData[i].date <= target) return i;
    }
    return 0; 
  };


  const targets = {
    "1D": new Date(lastDate.getTime() - 1 * msInDay),
    "1W": new Date(lastDate.getTime() - 7 * msInDay),
    "1M": new Date(lastDate.getFullYear(), lastDate.getMonth() - 1, lastDate.getDate()),
    "3M": new Date(lastDate.getFullYear(), lastDate.getMonth() - 3, lastDate.getDate()),
    "6M": new Date(lastDate.getFullYear(), lastDate.getMonth() - 6, lastDate.getDate()),
    "1Y": new Date(lastDate.getFullYear() - 1, lastDate.getMonth(), lastDate.getDate()),
    "3Y": new Date(lastDate.getFullYear() - 3, lastDate.getMonth(), lastDate.getDate()),
    "YTD": new Date(lastDate.getFullYear(), 0, 1)
  };

  const out = {};

  
  for (const key in targets) {
    const idx = findClosestIndex(targets[key]);
    const baseNav = navData[idx].nav;

    if (baseNav > 0) {
      out[key] = Number((((last.nav / baseNav) - 1) * 100).toFixed(2));
    } else {
      out[key] = null;
    }
  }

 
  const firstNav = navData[0].nav;
  if (firstNav > 0) {
    out["SI"] = Number((((last.nav / firstNav) - 1) * 100).toFixed(2));
  } else {
    out["SI"] = null;
  }

 
  let peak = -Infinity;
  let maxDD = 0;
  let currentDD = 0;

  for (const d of navData) {
    peak = Math.max(peak, d.nav);
    const dd = peak > 0 ? (d.nav - peak) / peak : 0;
    currentDD = dd * 100;
    maxDD = Math.min(maxDD, currentDD); 
  }

  out["DD"] = Number(currentDD.toFixed(2));
  out["MAXDD"] = Number(maxDD.toFixed(2));

  return out;
}

export function formatDateShort(d) {
  return format(d, "yyyy-MM-dd");
}
