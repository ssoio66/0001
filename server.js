const fs = require("fs");
const http = require("http");
const path = require("path");
const { TextDecoder } = require("util");
const environmentHandler = require("./api/environment.js");

const PORT = Number(process.env.PORT || 5173);
const ROOT_DIR = __dirname;
const FUNERAL_CSV_PATH = path.join(ROOT_DIR, "data", "pet-funeral-services.csv");
const CENTER_CSV_PATH = path.join(ROOT_DIR, "data", "health-promotion-centers.csv");

// 공공데이터포털 일반 인증키입니다. 다른 키로 테스트하려면 환경변수로 교체하세요.
// PowerShell 예: $env:PUBLIC_DATA_SERVICE_KEY="발급받은_일반_인증키"; npm start
const PUBLIC_DATA_SERVICE_KEY =
  process.env.PUBLIC_DATA_SERVICE_KEY ||
  process.env.PET_FUNERAL_API_SERVICE_KEY ||
  process.env.HEALTH_CENTER_SERVICE_KEY ||
  "";

const PET_FUNERAL_API_ENDPOINT =
  process.env.PET_FUNERAL_API_ENDPOINT ||
  "https://api.odcloud.kr/api/15073587/v1/uddi:fba10d4f-b29f-4ab0-abec-ea5a8076e5ea";

const HEALTH_CENTER_API_ENDPOINT =
  process.env.HEALTH_CENTER_API_ENDPOINT ||
  "https://api.data.go.kr/openapi/tn_pubr_public_hp_cnter_api";

const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".jpg": "image/jpeg",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".txt": "text/plain; charset=utf-8"
};

const regionSearchAliases = {
  "서울": ["서울", "서울특별시"],
  "부산": ["부산", "부산광역시"],
  "대구": ["대구", "대구광역시"],
  "인천": ["인천", "인천광역시"],
  "광주": ["광주", "광주광역시"],
  "대전": ["대전", "대전광역시"],
  "울산": ["울산", "울산광역시"],
  "세종": ["세종", "세종특별자치시"],
  "경기": ["경기", "경기도"],
  "강원": ["강원", "강원도", "강원특별자치도"],
  "충북": ["충북", "충청북도"],
  "충남": ["충남", "충청남도"],
  "전북": ["전북", "전라북도", "전북특별자치도"],
  "전남": ["전남", "전라남도"],
  "경북": ["경북", "경상북도"],
  "경남": ["경남", "경상남도"],
  "제주": ["제주", "제주도", "제주특별자치도"]
};

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  response.end(JSON.stringify(payload));
}

function expandRegionKeywords(keyword) {
  const trimmed = String(keyword || "").trim().toLowerCase();
  if (!trimmed) return [];

  const aliases = regionSearchAliases[trimmed] || [trimmed];
  return [...new Set([trimmed, ...aliases.map((alias) => alias.toLowerCase())])];
}

function matchesRegionText(text, keyword) {
  const keywords = expandRegionKeywords(keyword);
  if (!keywords.length) return true;
  const haystack = String(text || "").toLowerCase();
  return keywords.some((searchWord) => haystack.includes(searchWord));
}

function toNumber(value) {
  const number = Number(String(value ?? "").replace(/,/g, "").trim());
  return Number.isFinite(number) ? number : 0;
}

function parseCsvLine(line) {
  const cells = [];
  let value = "";
  let quoted = false;

  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];
    const next = line[index + 1];

    if (character === '"' && next === '"') {
      value += '"';
      index += 1;
    } else if (character === '"') {
      quoted = !quoted;
    } else if (character === "," && !quoted) {
      cells.push(value);
      value = "";
    } else {
      value += character;
    }
  }

  cells.push(value);
  return cells;
}

function readCsvText(filePath) {
  const buffer = fs.readFileSync(filePath);
  try {
    return new TextDecoder("euc-kr").decode(buffer);
  } catch (error) {
    return buffer.toString("utf8");
  }
}

function readCsvRows(filePath) {
  const text = readCsvText(filePath).replace(/^\uFEFF/, "");
  const lines = text.split(/\r?\n/).filter(Boolean);
  const headers = parseCsvLine(lines.shift() || "").map((header) => header.trim());

  return lines.map((line) => {
    const values = parseCsvLine(line);
    return Object.fromEntries(headers.map((header, index) => [header, values[index] || ""]));
  });
}

function extractItems(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.response?.body?.items)) return payload.response.body.items;
  if (payload?.response?.body?.items?.item) {
    return Array.isArray(payload.response.body.items.item)
      ? payload.response.body.items.item
      : [payload.response.body.items.item];
  }
  return [];
}

function normalizeFuneralRow(row) {
  const region = row.region || row["지역"] || row.ctprvnNm || row.signguNm || "지역 미상";
  const businessCount = toNumber(row.businessCount ?? row["동물장묘업(업체 수)"]);
  const funeralFacility = toNumber(row.funeralFacility ?? row["장례시설"]);
  const enshrineFacility = toNumber(row.enshrineFacility ?? row["봉안시설"]);
  const cremationFacility = toNumber(row.cremationFacility ?? row["화장시설"]);
  const dryingFacility = toNumber(row.dryingFacility ?? row["건조장"]);
  const workers = toNumber(row.workers ?? row["종사자수(명)"]);
  const address = row.address || row["소재지도로명주소"] || row["소재지지번주소"] || row.rdnWhlAddr || row.siteWhlAddr || "";

  return {
    region,
    address,
    businessCount,
    percent: toNumber(row.percent ?? row["백분율"]),
    funeralFacility,
    enshrineFacility,
    cremationFacility,
    dryingFacility,
    workers,
    name: row.name || `${region} 반려동물 장묘업 현황`,
    service: `장례 ${funeralFacility} · 봉안 ${enshrineFacility} · 화장 ${cremationFacility} · 건조 ${dryingFacility}`
  };
}

function normalizeCenterRow(row) {
  const roadAddress = row.address || row["소재지도로명주소"] || row.rdnmadr || "";
  const lotAddress = row["소재지지번주소"] || row.lnmadr || "";
  const address = roadAddress || lotAddress;
  const doctorCount = toNumber(row.doctorCount ?? row["의사수"] ?? row.doctrCo);
  const nurseCount = toNumber(row.nurseCount ?? row["간호사수"] ?? row.nurseCo);
  const socialWorkerCount = toNumber(row.socialWorkerCount ?? row["사회복지사수"] ?? row.scrcsCo);
  const nutritionistCount = toNumber(row.nutritionistCount ?? row["영양사수"] ?? row.ntrstCo);

  return {
    name: row.name || row["건강증진센터명"] || row.hpCnterNm || "센터명 미상",
    category: row.category || row["건강증진센터구분"] || row.hpCnterSe || "구분 미상",
    region: row.region || address.split(" ").slice(0, 2).join(" ") || row["제공기관명"] || row.insttNm || "지역 미상",
    address,
    lotAddress,
    latitude: toNumber(row.latitude ?? row["위도"]),
    longitude: toNumber(row.longitude ?? row["경도"]),
    work: row.work || row["건강증진업무내용"] || row.hpCnterJob || "",
    phone: row.phone || row["운영기관전화번호"] || row.operPhoneNumber || row["관리기관전화번호"] || row.phoneNumber || "",
    operator: row.operator || row["운영기관명"] || row.operInstitutionNm || "",
    manager: row.manager || row["관리기관명"] || row.institutionNm || "",
    startTime: row.startTime || row["운영시작시각"] || row.operOpenHhmm || "",
    endTime: row.endTime || row["운영종료시각"] || row.operColseHhmm || "",
    closedDays: row.closedDays || row["휴무일정보"] || row.rstdeInfo || "",
    doctorCount,
    nurseCount,
    socialWorkerCount,
    nutritionistCount,
    otherStaff: row.otherStaff || row["기타인력현황"] || row.etcHnfSttus || "",
    staffCount: doctorCount + nurseCount + socialWorkerCount + nutritionistCount,
    dataDate: row.dataDate || row["데이터기준일자"] || row.referenceDate || ""
  };
}

function filterFuneralItems(items, keyword) {
  return items.filter((item) => matchesRegionText([
    item.region,
    item.address,
    item.name,
    item.service
  ].join(" "), keyword));
}

function filterCenterItems(items, keyword) {
  return items.filter((item) => matchesRegionText([
    item.region,
    item.address,
    item.lotAddress,
    item.name,
    item.category,
    item.work,
    item.operator,
    item.manager
  ].join(" "), keyword));
}

async function fetchFuneralApiItems(keyword) {
  const apiUrl = new URL(PET_FUNERAL_API_ENDPOINT);
  apiUrl.searchParams.set("serviceKey", PUBLIC_DATA_SERVICE_KEY);
  apiUrl.searchParams.set("page", "1");
  apiUrl.searchParams.set("perPage", "1000");
  apiUrl.searchParams.set("returnType", "json");

  const apiResponse = await fetch(apiUrl);
  const text = await apiResponse.text();
  if (!apiResponse.ok) {
    throw new Error(`Pet funeral API responded with ${apiResponse.status}: ${text.slice(0, 160)}`);
  }

  return filterFuneralItems(extractItems(JSON.parse(text)).map(normalizeFuneralRow), keyword);
}

async function fetchCenterApiItems(keyword) {
  const perPage = 100;
  let pageNo = 1;
  let totalCount = Infinity;
  const rows = [];

  while (rows.length < totalCount) {
    const apiUrl = new URL(HEALTH_CENTER_API_ENDPOINT);
    apiUrl.searchParams.set("serviceKey", PUBLIC_DATA_SERVICE_KEY);
    apiUrl.searchParams.set("ServiceKey", PUBLIC_DATA_SERVICE_KEY);
    apiUrl.searchParams.set("pageNo", String(pageNo));
    apiUrl.searchParams.set("numOfRows", String(perPage));
    apiUrl.searchParams.set("type", "json");

    const apiResponse = await fetch(apiUrl);
    const text = await apiResponse.text();
    if (!apiResponse.ok) {
      throw new Error(`Health center API responded with ${apiResponse.status}: ${text.slice(0, 160)}`);
    }

    const payload = JSON.parse(text);
    const items = extractItems(payload);
    totalCount = toNumber(payload?.response?.body?.totalCount) || items.length;
    rows.push(...items);

    if (!items.length || items.length < perPage) break;
    pageNo += 1;
  }

  return filterCenterItems(rows.map(normalizeCenterRow), keyword);
}

function readFuneralCsvItems(keyword) {
  return filterFuneralItems(readCsvRows(FUNERAL_CSV_PATH).map(normalizeFuneralRow), keyword);
}

function readCenterCsvItems(keyword) {
  return filterCenterItems(readCsvRows(CENTER_CSV_PATH).map(normalizeCenterRow), keyword);
}

async function handleFuneralServices(request, response) {
  const requestUrl = new URL(request.url, `http://${request.headers.host}`);
  const keyword = requestUrl.searchParams.get("keyword") || "";

  try {
    const items = await fetchFuneralApiItems(keyword);
    return sendJson(response, 200, {
      source: "api",
      keyword,
      items,
      limitation: "장묘업 API는 소재지 주소가 없는 지역별 집계 데이터라 지역 컬럼 기준으로 필터링합니다."
    });
  } catch (error) {
    console.warn("[pet-funeral proxy] API failed, falling back to CSV:", error.message);
  }

  try {
    const items = readFuneralCsvItems(keyword);
    return sendJson(response, 200, {
      source: "csv",
      keyword,
      items,
      limitation: "장묘업 CSV는 소재지 주소가 없는 지역별 집계 데이터라 지역 컬럼 기준으로 필터링합니다."
    });
  } catch (error) {
    return sendJson(response, 500, { source: "error", keyword, items: [], message: error.message });
  }
}

async function handleHealthCenters(request, response) {
  const requestUrl = new URL(request.url, `http://${request.headers.host}`);
  const keyword = requestUrl.searchParams.get("keyword") || "";

  try {
    const items = await fetchCenterApiItems(keyword);
    if (!keyword || items.length > 0) {
      return sendJson(response, 200, { source: "api", keyword, items });
    }
  } catch (error) {
    console.warn("[health-center proxy] API failed, falling back to CSV:", error.message);
  }

  try {
    return sendJson(response, 200, { source: "csv", keyword, items: readCenterCsvItems(keyword) });
  } catch (error) {
    return sendJson(response, 500, { source: "error", keyword, items: [], message: error.message });
  }
}

function serveStatic(request, response) {
  const requestUrl = new URL(request.url, `http://${request.headers.host}`);
  const decodedPath = decodeURIComponent(requestUrl.pathname);
  const relativePath = decodedPath === "/" ? "index.html" : decodedPath.replace(/^\/+/, "");
  const filePath = path.resolve(ROOT_DIR, relativePath);

  if (!filePath.startsWith(ROOT_DIR)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      response.writeHead(404);
      response.end("Not found");
      return;
    }

    response.writeHead(200, {
      "Content-Type": MIME_TYPES[path.extname(filePath)] || "application/octet-stream"
    });
    response.end(data);
  });
}

const server = http.createServer((request, response) => {
  if (request.url.startsWith("/api/environment")) {
    const requestUrl = new URL(request.url, `http://${request.headers.host}`);
    process.env.PUBLIC_DATA_SERVICE_KEY ||= PUBLIC_DATA_SERVICE_KEY;
    request.query = Object.fromEntries(requestUrl.searchParams.entries());
    response.status = (statusCode) => {
      response.statusCode = statusCode;
      return response;
    };
    response.json = (payload) => sendJson(response, response.statusCode || 200, payload);
    environmentHandler(request, response);
    return;
  }

  if (request.url.startsWith("/api/pet-funeral-services")) {
    handleFuneralServices(request, response);
    return;
  }

  if (request.url.startsWith("/api/health-promotion-centers")) {
    handleHealthCenters(request, response);
    return;
  }

  serveStatic(request, response);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`be re-nard prototype running at http://127.0.0.1:${PORT}/index.html`);
});
