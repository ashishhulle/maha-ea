const SHEET_ID = "1bshztUQBrAAbJamvudtkIh0CdPaz51MUc5YHtkYkIjY";

function sheetUrl(sheetName: string) {
  return `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`;
}

function parseCSV(csv: string): string[][] {
  const rows: string[][] = [];
  const lines = csv.split("\n");
  for (const line of lines) {
    if (!line.trim()) continue;
    const row: string[] = [];
    let current = "";
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === "," && !inQuotes) {
        row.push(current);
        current = "";
      } else {
        current += ch;
      }
    }
    row.push(current);
    rows.push(row);
  }
  return rows;
}

function csvToObjects(csv: string): Record<string, string>[] {
  const rows = parseCSV(csv);
  if (rows.length < 2) return [];
  const headers = rows[0];
  return rows.slice(1).map((row) => {
    const obj: Record<string, string> = {};
    headers.forEach((h, i) => {
      obj[h] = row[i] || "";
    });
    return obj;
  });
}

export interface CutoffEntry {
  year: string;
  round: string;
  collegeCode: string;
  collegeName: string;
  branchCode: string;
  branchName: string;
  quota: string;
  category: string;
  seatType: string;
  meritNo: number;
  gender: string;
  percentile: number;
  intake: number;
  website: string;
}

export interface DateEntry {
  srNo: string;
  activity: string;
  date: string;
}

export interface DocumentEntry {
  srNo: string;
  document: string;
  category: string;
}

export interface DownloadEntry {
  srNo: string;
  fileName: string;
  link: string;
}

export interface LinkEntry {
  srNo: string;
  purpose: string;
  link: string;
}

async function fetchSheet(sheetName: string): Promise<Record<string, string>[]> {
  const res = await fetch(sheetUrl(sheetName));
  if (!res.ok) throw new Error(`Failed to fetch ${sheetName}`);
  const text = await res.text();
  return csvToObjects(text);
}

export async function fetchCutoffs(): Promise<CutoffEntry[]> {
  const data = await fetchSheet("cutoff");
  return data.map((r) => ({
    year: (r["Year"] || "").trim(),
    round: (r["Round"] || "").trim(),
    collegeCode: (r["College Code"] || "").trim(),
    collegeName: (r["College Name"] || "").trim(),
    branchCode: (r["Branch Code"] || "").trim(),
    branchName: (r["Branch Name"] || "").trim(),
    quota: (r["Quota"] || "").trim(),
    category: (r["Category"] || "").trim(),
    seatType: (r["Seat Type"] || "").trim(),
    meritNo: parseInt((r["Merit No"] || "").trim()) || 0,
    gender: (r["Gender"] || "").trim(),
    percentile: parseFloat((r["Percentile"] || "").trim()) || 0,
    intake: parseInt((r["Intake"] || "").trim()) || 0,
    website: (r["Website"] || "").trim(),
  }));
}

export async function fetchDates(): Promise<DateEntry[]> {
  const data = await fetchSheet("dates");
  return data.map((r) => ({
    srNo: r["Sr. No."] || "",
    activity: r["Activity"] || "",
    date: r["Date"] || "",
  }));
}

export async function fetchDocuments(): Promise<DocumentEntry[]> {
  const data = await fetchSheet("documents");
  return data.map((r) => ({
    srNo: r["Sr. No."] || "",
    document: r["Document"] || "",
    category: r["Category"] || "",
  }));
}

export async function fetchDownloads(): Promise<DownloadEntry[]> {
  const data = await fetchSheet("downloads");
  return data.map((r) => ({
    srNo: r["Sr. No."] || "",
    fileName: r["File Name"] || "",
    link: r["Link"] || "",
  }));
}

export async function fetchLinks(): Promise<LinkEntry[]> {
  const data = await fetchSheet("links");
  return data.map((r) => ({
    srNo: r["Sr. No."] || "",
    purpose: r["Purpose"] || "",
    link: r["Link"] || "",
  }));
}

// Extract unique values from cutoff data
export function getUniqueColleges(data: CutoffEntry[]) {
  const map = new Map<string, string>();
  data.forEach((d) => {
    if (d.collegeCode && d.collegeName) map.set(d.collegeCode, d.collegeName);
  });
  return Array.from(map.entries())
    .map(([code, name]) => ({ code: code.trim(), name: name.trim() }))
    .filter((item) => item.code !== "" && item.name !== "")
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getUniqueBranches(data: CutoffEntry[]) {
  const map = new Map<string, string>();
  data.forEach((d) => {
    if (d.branchCode && d.branchName) map.set(d.branchCode, d.branchName);
  });
  return Array.from(map.entries())
    .map(([code, name]) => ({ code: code.trim(), name: name.trim() }))
    .filter((item) => item.code !== "" && item.name !== "")
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getUniqueYears(data: CutoffEntry[]) {
  return [...new Set(data.map((d) => d.year.trim()).filter(Boolean))].sort().reverse();
}

export function getUniqueRounds(data: CutoffEntry[]) {
  return [...new Set(data.map((d) => d.round.trim()).filter(Boolean))].sort();
}
