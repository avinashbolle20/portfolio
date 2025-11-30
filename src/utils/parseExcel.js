import * as XLSX from "xlsx";


export async function parseNAVFromExcel(path = "/data/nav.xlsx") {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Failed to load Excel file at ${path}`);
  }

  const arrayBuffer = await response.arrayBuffer();
  const workbook = XLSX.read(arrayBuffer, { type: "array" });
  const sheet = workbook.Sheets[workbook.SheetNames[0]];

  const raw = XLSX.utils.sheet_to_json(sheet, { header: 1 });


  const headerRowIndex = raw.findIndex(
    row =>
      Array.isArray(row) &&
      row.some(cell =>
        typeof cell === "string" &&
        cell.toLowerCase().includes("nav date")
      )
  );

  if (headerRowIndex === -1) {
    throw new Error("NAV Date header not found in Excel");
  }

  const rows = raw.slice(headerRowIndex + 1);

  const parsed = rows
    .map(row => {
      const [dateStr, navValue] = row;

      if (typeof dateStr !== "string" || !dateStr.includes("-")) {
        return null;
      }

      const [dd, mm, yyyy] = dateStr.split("-");
      const date = new Date(Number(yyyy), Number(mm) - 1, Number(dd));

      return {
        date,
        nav: Number(navValue)
      };
    })
    .filter(x => x && !Number.isNaN(x.nav));

  parsed.sort((a, b) => a.date - b.date);

  return parsed;
}
