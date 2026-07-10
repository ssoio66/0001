const KMA_BASE_URL = "https://apis.data.go.kr/1360000/VilageFcstInfoService_2.0";
const AIR_BASE_URL = "https://apis.data.go.kr/B552584/ArpltnInforInqireSvc";

const KO = {
  seoul: "\uC11C\uC6B8",
  busan: "\uBD80\uC0B0",
  daegu: "\uB300\uAD6C",
  incheon: "\uC778\uCC9C",
  gwangju: "\uAD11\uC8FC",
  daejeon: "\uB300\uC804",
  ulsan: "\uC6B8\uC0B0",
  sejong: "\uC138\uC885",
  gyeonggi: "\uACBD\uAE30",
  gangwon: "\uAC15\uC6D0",
  chungbuk: "\uCDA9\uBD81",
  chungnam: "\uCDA9\uB0A8",
  jeonbuk: "\uC804\uBD81",
  jeonnam: "\uC804\uB0A8",
  gyeongbuk: "\uACBD\uBD81",
  gyeongnam: "\uACBD\uB0A8",
  jeju: "\uC81C\uC8FC"
};

const REGION_FROM_NAME = [
  [KO.seoul, KO.seoul],
  ["\uC11C\uC6B8\uD2B9\uBCC4\uC2DC", KO.seoul],
  [KO.busan, KO.busan],
  [KO.daegu, KO.daegu],
  [KO.incheon, KO.incheon],
  [KO.gwangju, KO.gwangju],
  [KO.daejeon, KO.daejeon],
  [KO.ulsan, KO.ulsan],
  [KO.sejong, KO.sejong],
  [KO.gyeonggi, KO.gyeonggi],
  [KO.gangwon, KO.gangwon],
  [KO.chungbuk, KO.chungbuk],
  [KO.chungnam, KO.chungnam],
  [KO.jeonbuk, KO.jeonbuk],
  [KO.jeonnam, KO.jeonnam],
  [KO.gyeongbuk, KO.gyeongbuk],
  [KO.gyeongnam, KO.gyeongnam],
  [KO.jeju, KO.jeju]
];

const RESPONSE_TEXT = {
  missingKeys: "Set PUBLIC_DATA_SERVICE_KEY, or set KMA_SERVICE_KEY and AIRKOREA_SERVICE_KEY separately.",
  notConfiguredAdvice: "\uC2E4\uC2DC\uAC04 \uD658\uACBD \uB370\uC774\uD130 \uD0A4\uB97C \uC5F0\uACB0\uD558\uBA74 \uC0B0\uCC45 \uCD94\uCC9C\uC774 \uC790\uB3D9 \uACC4\uC0B0\uB429\uB2C8\uB2E4.",
  rainAdvice: "\uBE44 \uC608\uBCF4\uAC00 \uC788\uC5B4 \uC2E4\uB0B4 \uD638\uD761 \uC138\uC158\uC774\uB098 \uC9E7\uC740 \uC2A4\uD2B8\uB808\uCE6D\uC744 \uCD94\uCC9C\uD574\uC694.",
  dustAdvice: "\uB300\uAE30\uC9C8\uC774 \uC88B\uC9C0 \uC54A\uC544 \uC2E4\uC678 \uC0B0\uCC45\uBCF4\uB2E4 \uC2E4\uB0B4 \uD68C\uBCF5 \uB8E8\uD2F4\uC774 \uC88B\uC544\uC694.",
  harshWeatherAdvice: "\uC678\uBD80 \uD658\uACBD\uC774 \uBD80\uB2F4\uB420 \uC218 \uC788\uC5B4 10\uBD84 \uC774\uB0B4\uC758 \uC9E7\uC740 \uC678\uCD9C\uB9CC \uAD8C\uD574\uC694.",
  walkAdvice: "\uB0A0\uC528\uC640 \uB300\uAE30\uC9C8\uC774 \uC548\uC815\uC801\uC774\uB77C 10\uBD84 \uC815\uB3C4\uC758 \uC9E7\uC740 \uC0B0\uCC45\uC744 \uCD94\uCC9C\uD560 \uC218 \uC788\uC5B4\uC694.",
  fallbackAdvice: "\uC2E4\uC2DC\uAC04 \uD658\uACBD \uB370\uC774\uD130\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD574 \uAE30\uBCF8 \uD68C\uBCF5 \uB8E8\uD2F4\uC744 \uCD94\uCC9C\uD569\uB2C8\uB2E4.",
  weatherSource: "\uAE30\uC0C1\uCCAD_\uB2E8\uAE30\uC608\uBCF4 \uC870\uD68C\uC11C\uBE44\uC2A4",
  airSource: "\uD55C\uAD6D\uD658\uACBD\uACF5\uB2E8_\uC5D0\uC5B4\uCF54\uB9AC\uC544_\uB300\uAE30\uC624\uC5FC\uC815\uBCF4"
};

function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

function getKstParts(date = new Date()) {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });
  const parts = Object.fromEntries(formatter.formatToParts(date).map((part) => [part.type, part.value]));
  return {
    date: `${parts.year}${parts.month}${parts.day}`,
    hour: Number(parts.hour),
    minute: Number(parts.minute)
  };
}

function getUltraSrtBaseTime() {
  const kst = getKstParts();
  let hour = kst.minute < 45 ? kst.hour - 1 : kst.hour;
  let date = kst.date;

  if (hour < 0) {
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);
    date = getKstParts(yesterday).date;
    hour = 23;
  }

  return {
    baseDate: date,
    baseTime: `${String(hour).padStart(2, "0")}00`
  };
}

function latLonToGrid(lat, lon) {
  const RE = 6371.00877;
  const GRID = 5.0;
  const SLAT1 = 30.0;
  const SLAT2 = 60.0;
  const OLON = 126.0;
  const OLAT = 38.0;
  const XO = 43;
  const YO = 136;
  const DEGRAD = Math.PI / 180.0;

  const re = RE / GRID;
  const slat1 = SLAT1 * DEGRAD;
  const slat2 = SLAT2 * DEGRAD;
  const olon = OLON * DEGRAD;
  const olat = OLAT * DEGRAD;

  let sn = Math.tan(Math.PI * 0.25 + slat2 * 0.5) / Math.tan(Math.PI * 0.25 + slat1 * 0.5);
  sn = Math.log(Math.cos(slat1) / Math.cos(slat2)) / Math.log(sn);

  let sf = Math.tan(Math.PI * 0.25 + slat1 * 0.5);
  sf = (Math.pow(sf, sn) * Math.cos(slat1)) / sn;

  let ro = Math.tan(Math.PI * 0.25 + olat * 0.5);
  ro = (re * sf) / Math.pow(ro, sn);

  let ra = Math.tan(Math.PI * 0.25 + lat * DEGRAD * 0.5);
  ra = (re * sf) / Math.pow(ra, sn);

  let theta = lon * DEGRAD - olon;
  if (theta > Math.PI) theta -= 2.0 * Math.PI;
  if (theta < -Math.PI) theta += 2.0 * Math.PI;
  theta *= sn;

  return {
    nx: Math.floor(ra * Math.sin(theta) + XO + 0.5),
    ny: Math.floor(ro - ra * Math.cos(theta) + YO + 0.5)
  };
}

function resolveSidoName(region = "") {
  const found = REGION_FROM_NAME.find(([needle]) => region.includes(needle));
  return found?.[1] || KO.seoul;
}

function formatWeatherObservedAt(baseDate, baseTime) {
  if (!baseDate || !baseTime) return null;
  return `${baseDate.slice(0, 4)}-${baseDate.slice(4, 6)}-${baseDate.slice(6, 8)} ${baseTime.slice(0, 2)}:${baseTime.slice(2, 4)}`;
}

function normalizeWeatherItems(items = [], baseDate, baseTime) {
  const byCategory = Object.fromEntries(items.map((item) => [item.category, item.obsrValue ?? item.fcstValue]));
  return {
    observedAt: formatWeatherObservedAt(baseDate, baseTime),
    temperature: byCategory.T1H ?? byCategory.TMP ?? null,
    precipitationType: byCategory.PTY ?? null,
    rain1h: byCategory.RN1 ?? null,
    humidity: byCategory.REH ?? null,
    windSpeed: byCategory.WSD ?? null,
    raw: byCategory
  };
}

function normalizeAirItem(item = {}) {
  return {
    stationName: item.stationName || null,
    dataTime: item.dataTime || null,
    pm10: item.pm10Value || null,
    pm25: item.pm25Value || null,
    o3: item.o3Value || null,
    khai: item.khaiValue || null,
    khaiGrade: item.khaiGrade || null
  };
}

function buildWalkAdvice(weather, air) {
  const temp = Number(weather.temperature);
  const wind = Number(weather.windSpeed);
  const pm10 = Number(air.pm10);
  const pm25 = Number(air.pm25);
  const hasRain = weather.precipitationType && weather.precipitationType !== "0";

  if (hasRain) return RESPONSE_TEXT.rainAdvice;
  if (pm10 >= 81 || pm25 >= 36) return RESPONSE_TEXT.dustAdvice;
  if (temp <= 0 || temp >= 32 || wind >= 8) return RESPONSE_TEXT.harshWeatherAdvice;
  return RESPONSE_TEXT.walkAdvice;
}

async function fetchJson(url) {
  const response = await fetch(url);
  const text = await response.text();
  if (!response.ok) throw new Error(`Request failed: ${response.status} ${text.slice(0, 120)}`);

  const payload = JSON.parse(text);
  const resultCode = payload?.response?.header?.resultCode;
  if (resultCode && resultCode !== "00") {
    throw new Error(payload.response.header.resultMsg || `API resultCode ${resultCode}`);
  }

  return payload;
}

async function handler(req, res) {
  setCors(res);
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });

  const sharedKey = process.env.PUBLIC_DATA_SERVICE_KEY || process.env.DATA_GO_KR_SERVICE_KEY;
  const kmaKey = process.env.KMA_SERVICE_KEY || sharedKey;
  const airKey = process.env.AIRKOREA_SERVICE_KEY || sharedKey;

  if (!kmaKey || !airKey) {
    return res.status(200).json({
      configured: false,
      message: RESPONSE_TEXT.missingKeys,
      weather: null,
      airQuality: null,
      walkAdvice: RESPONSE_TEXT.notConfiguredAdvice
    });
  }

  const lat = Number(req.query.lat || 37.5665);
  const lon = Number(req.query.lon || 126.978);
  const region = String(req.query.region || KO.seoul);
  const { nx, ny } = latLonToGrid(lat, lon);
  const { baseDate, baseTime } = getUltraSrtBaseTime();
  const sidoName = resolveSidoName(region);

  const weatherUrl = new URL(`${KMA_BASE_URL}/getUltraSrtNcst`);
  weatherUrl.searchParams.set("ServiceKey", kmaKey);
  weatherUrl.searchParams.set("pageNo", "1");
  weatherUrl.searchParams.set("numOfRows", "100");
  weatherUrl.searchParams.set("dataType", "JSON");
  weatherUrl.searchParams.set("base_date", baseDate);
  weatherUrl.searchParams.set("base_time", baseTime);
  weatherUrl.searchParams.set("nx", String(nx));
  weatherUrl.searchParams.set("ny", String(ny));

  const airUrl = new URL(`${AIR_BASE_URL}/getCtprvnRltmMesureDnsty`);
  airUrl.searchParams.set("serviceKey", airKey);
  airUrl.searchParams.set("returnType", "json");
  airUrl.searchParams.set("numOfRows", "100");
  airUrl.searchParams.set("pageNo", "1");
  airUrl.searchParams.set("sidoName", sidoName);
  airUrl.searchParams.set("ver", "1.0");

  try {
    const [weatherPayload, airPayload] = await Promise.all([fetchJson(weatherUrl), fetchJson(airUrl)]);
    const weatherItems = weatherPayload?.response?.body?.items?.item || [];
    const airItems = airPayload?.response?.body?.items || [];
    const weather = normalizeWeatherItems(weatherItems, baseDate, baseTime);
    const airQuality = normalizeAirItem(airItems[0]);

    return res.status(200).json({
      configured: true,
      location: { lat, lon, region, nx, ny, sidoName },
      weather,
      airQuality,
      walkAdvice: buildWalkAdvice(weather, airQuality),
      source: {
        weather: RESPONSE_TEXT.weatherSource,
        airQuality: RESPONSE_TEXT.airSource
      }
    });
  } catch (error) {
    return res.status(502).json({
      configured: true,
      error: error.message,
      weather: null,
      airQuality: null,
      walkAdvice: RESPONSE_TEXT.fallbackAdvice
    });
  }
}

module.exports = handler;
