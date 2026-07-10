const screens = [...document.querySelectorAll(".screen")];
const tabs = [...document.querySelectorAll(".tab")];
const chips = [...document.querySelectorAll(".chip")];
const stageLabel = document.querySelector("#stageLabel");
const levelLabel = document.querySelector("#levelLabel");
const levelReason = document.querySelector("#levelReason");
const roomLevel = document.querySelector("#roomLevel");
const roomTitle = document.querySelector("#roomTitle");
const roomCopy = document.querySelector("#roomCopy");
const roomScene = document.querySelector("#roomScene");
const breathText = document.querySelector("#breathText");
const therapyBreathButton = document.querySelector("#therapyBreathButton");
const therapyBreathPhase = document.querySelector("#therapyBreathPhase");
const therapyBreathTime = document.querySelector("#therapyBreathTime");
const stressLabel = document.querySelector("#stressLabel");
const stressFill = document.querySelector("#stressFill");
const dbtMessage = document.querySelector("#dbtMessage");
const stabilizePhone = document.querySelector(".stabilize-phone");
const awarenessRoom = document.querySelector("#awarenessRoom");
const awarenessRoomCopy = document.querySelector("#awarenessRoomCopy");
const emotionLogLabel = document.querySelector("#emotionLogLabel");
const emotionButtons = [...document.querySelectorAll(".emotion-chip")];
const compassionPhone = document.querySelector(".compassion-phone");
const reframeButton = document.querySelector("#reframeButton");
const compassionSceneCopy = document.querySelector("#compassionSceneCopy");
const valueButtons = [...document.querySelectorAll(".value-button")];
const missionTitle = document.querySelector("#missionTitle");
const missionCopy = document.querySelector("#missionCopy");
const missionSync = document.querySelector("#missionSync");
const missionProgress = document.querySelector("#missionProgress");
const acceptanceRoom = document.querySelector("#acceptanceRoom");
const acceptanceRoomCopy = document.querySelector("#acceptanceRoomCopy");
const insightPhone = document.querySelector(".insight-phone");
const insightModes = [...document.querySelectorAll(".insight-mode")];
const insightPanels = [...document.querySelectorAll(".insight-panel")];
const pauseButton = document.querySelector(".pause-button");
const meaningPhone = document.querySelector(".meaning-phone");
const timelineItems = [...document.querySelectorAll(".timeline-item")];
const chapterTitle = document.querySelector("#chapterTitle");
const chapterCopy = document.querySelector("#chapterCopy");
const meaningCompleteButton = document.querySelector("#meaningCompleteButton");
const memorialMarkers = [...document.querySelectorAll(".memorial-marker")];
const memorialRegion = document.querySelector("#memorialRegion");
const memorialName = document.querySelector("#memorialName");
const memorialFeature = document.querySelector("#memorialFeature");
const memorialService = document.querySelector("#memorialService");
const memorialMeta = document.querySelector("#memorialMeta");
const funeralRegionTags = [...document.querySelectorAll("#funeralRegionTags button")];
const funeralTotal = document.querySelector("#funeralTotal");
const funeralRegionCount = document.querySelector("#funeralRegionCount");
const funeralActiveCount = document.querySelector("#funeralActiveCount");
const funeralTableBody = document.querySelector("#funeralTableBody");
const funeralApiNote = document.querySelector("#funeralApiNote");
const counselRegionTags = [...document.querySelectorAll("#counselRegionTags button")];
const counselTotal = document.querySelector("#counselTotal");
const counselRegionCount = document.querySelector("#counselRegionCount");
const counselStaffCount = document.querySelector("#counselStaffCount");
const counselTableBody = document.querySelector("#counselTableBody");
const counselApiNote = document.querySelector("#counselApiNote");
const counselLinks = [...document.querySelectorAll(".counsel-link")];
const counselingDashboard = document.querySelector("#counseling-dashboard");
const wellbeingCounselSlot = document.querySelector("#wellbeingCounselSlot");
const localCenterButton = document.querySelector("#localCenterButton");
const localCenterPanel = document.querySelector("#localCenterPanel");
const localCenterStatus = document.querySelector("#localCenterStatus");
const localCenterList = document.querySelector("#localCenterList");
const petlossConsultButton = document.querySelector("#petlossConsultButton");
const petlossConsultForm = document.querySelector("#petlossConsultForm");
const petlossConsultDone = document.querySelector("#petlossConsultDone");
const levelNavItems = [...document.querySelectorAll(".level-grid article[data-level-target]")];
const environmentWeather = document.querySelector("#environmentWeather");
const environmentAir = document.querySelector("#environmentAir");
const environmentTime = document.querySelector("#environmentTime");
const walkScore = document.querySelector("#walkScore");
const recoveryAdvice = document.querySelector("#recoveryAdvice");

// 공공데이터포털 [농림축산식품부_반려동물 장묘업 현황] 일반 인증키를 여기에서 교체해 테스트하세요.
const PET_FUNERAL_DATA_URL = "./data/pet-funeral-services.json";
const HEALTH_CENTER_DATA_URL = "./data/health-promotion-centers.json";

const levels = {
  1: {
    stage: "지지·안정 단계",
    label: "Level 1 안정화 추천",
    reason: "먼저 몸의 긴장을 낮추는 호흡 세션으로 시작합니다.",
    roomLevel: "Level 1 · 안정화",
    title: "버나드와 함께 호흡하기",
    copy: "지금은 이겨내는 것만으로 충분해요."
  },
  2: {
    stage: "진정한 슬픔 단계",
    label: "Level 2 정서 자각 추천",
    reason: "여러 감정을 안전하게 이름 붙이는 마음챙김 세션이 어울립니다.",
    roomLevel: "Level 2 · 정서 자각",
    title: "지금 느끼는 걸 이름 붙이기",
    copy: "여러 감정이 한꺼번에 와도 이상한 게 아니에요."
  },
  3: {
    stage: "분노·죄책감 단계",
    label: "Level 3 자기자비 추천",
    reason: "자기비난을 부드럽게 재구성하는 CBT 기반 저널을 제안합니다.",
    roomLevel: "Level 3 · 자기자비",
    title: "그 순간의 나를 다시 보기",
    copy: "최선을 다했다는 걸, 버나드는 알고 있어요."
  },
  4: {
    stage: "혼재 감정 단계",
    label: "Level 4 양가감정 수용 추천",
    reason: "슬픔과 안도감이 함께 있을 수 있음을 다루는 ACT 흐름입니다.",
    roomLevel: "Level 4 · 양가감정 수용",
    title: "오늘의 작은 가치 선택",
    copy: "슬픔과 홀가분함은 함께 있을 수 있어요."
  }
};

let currentLevel = 1;

function goTo(target) {
  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.dataset.screen === target);
  });
  tabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.goto === target);
  });
}

function scoreSelection() {
  const selected = chips.filter((chip) => chip.classList.contains("selected"));
  const score = {
    guilt: 0,
    anger: 0,
    relief: 0,
    sadness: 0,
    body: 0,
    risk: 0
  };

  selected.forEach((chip) => {
    const weight = chip.dataset.weight;
    if (weight === "guilt") score.guilt += 3;
    if (weight === "anger") score.anger += 2;
    if (weight === "relief") score.relief += 3;
    if (["sadness", "longing", "crying"].includes(weight)) score.sadness += 1;
    if (["fatigue", "sleep", "avoid"].includes(weight)) score.body += 1;
    if (["sound", "avoid"].includes(weight)) score.risk += 1;
  });

  if (score.relief > 0 && score.sadness > 0) return 4;
  if (score.guilt + score.anger >= 3) return 3;
  if (score.sadness + score.body >= 3 || score.risk > 0) return 2;
  return 1;
}

function updateRecommendation() {
  currentLevel = scoreSelection();
  const content = levels[currentLevel];
  stageLabel.textContent = content.stage;
  levelLabel.textContent = content.label;
  levelReason.textContent = content.reason;
  roomLevel.textContent = content.roomLevel;
  roomTitle.textContent = content.title;
  roomCopy.textContent = content.copy;
  roomScene.className = `room-scene level-${currentLevel}`;
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chip.classList.toggle("selected");
    updateRecommendation();
  });
});

document.querySelectorAll("[data-goto]").forEach((button) => {
  button.addEventListener("click", () => {
    goTo(button.dataset.goto);
  });
});

levelNavItems.forEach((item) => {
  item.setAttribute("tabindex", "0");
  item.setAttribute("role", "button");
  item.addEventListener("click", () => {
    levelNavItems.forEach((levelItem) => levelItem.classList.remove("active"));
    item.classList.add("active");
    document.querySelector(`#${item.dataset.levelTarget}`)?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
  item.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      item.click();
    }
  });
});

async function hydrateEnvironmentSignals() {
  if (!environmentWeather || !environmentAir || !walkScore || !recoveryAdvice) return;
  if (window.location.protocol === "file:") return;

  try {
    const response = await fetch("/api/environment?lat=37.5665&lon=126.978&region=%EC%84%9C%EC%9A%B8");
    if (!response.ok) return;
    const payload = await response.json();
    if (!payload.configured || !payload.weather || !payload.airQuality) return;

    const temp = payload.weather.temperature ? payload.weather.temperature + "\uB3C4" : "\uAE30\uC628 \uD655\uC778 \uC911";
    const rain = payload.weather.rain1h && payload.weather.rain1h !== "0" ? "\uAC15\uC218 " + payload.weather.rain1h + "mm" : "\uAC15\uC218 \uC5C6\uC74C";
    const pm10 = payload.airQuality.pm10 ? "\uBBF8\uC138\uBA3C\uC9C0 " + payload.airQuality.pm10 : "\uBBF8\uC138\uBA3C\uC9C0 \uD655\uC778 \uC911";
    const pm25 = payload.airQuality.pm25 ? "\uCD08\uBBF8\uC138\uBA3C\uC9C0 " + payload.airQuality.pm25 : "\uCD08\uBBF8\uC138\uBA3C\uC9C0 \uD655\uC778 \uC911";

    environmentWeather.textContent = temp + " / " + rain;
    environmentAir.textContent = pm10 + " / " + pm25;
    if (environmentTime) {
      const weatherTime = payload.weather.observedAt || "기상청 기준시각 확인 중";
      const airTime = payload.airQuality.dataTime || "대기질 측정시각 확인 중";
      const weatherSource = payload.source?.weather || "기상청_단기예보 조회서비스";
      const airSource = payload.source?.airQuality || "한국환경공단_에어코리아_대기오염정보";
      environmentTime.textContent = "출처: " + weatherSource + " / " + airSource + " · 기준시각: 날씨 " + weatherTime + " / 대기 " + airTime;
    }
    walkScore.textContent = payload.walkAdvice.includes("\uC2E4\uB0B4") ? "\uC2E4\uB0B4 \uD68C\uBCF5 \uAD8C\uC7A5" : "\uC9E7\uC740 \uC0B0\uCC45 \uAC00\uB2A5";
    recoveryAdvice.textContent = payload.walkAdvice;
  } catch (error) {
    // Keep the static demo values when the live endpoint is not available.
  }
}

hydrateEnvironmentSignals();
const breathStates = ["들이쉬기", "잠시 머물기", "천천히 내쉬기"];
let breathIndex = 0;

setInterval(() => {
  breathIndex = (breathIndex + 1) % breathStates.length;
  breathText.textContent = breathStates[breathIndex];
}, 3200);

const therapyBreathStates = [
  { phase: "들숨", seconds: 4, className: "phase-inhale" },
  { phase: "머무름", seconds: 7, className: "phase-hold" },
  { phase: "날숨", seconds: 8, className: "phase-exhale" }
];
let therapyBreathIndex = 0;
let therapyBreathRemaining = therapyBreathStates[0].seconds;

function renderTherapyBreath() {
  if (!therapyBreathButton || !therapyBreathPhase || !therapyBreathTime) return;
  const state = therapyBreathStates[therapyBreathIndex];
  const progress = Math.max(0, therapyBreathRemaining / state.seconds);

  therapyBreathPhase.textContent = state.phase;
  therapyBreathTime.textContent = `${therapyBreathRemaining}초`;
  therapyBreathButton.style.setProperty("--breath-progress", progress.toFixed(3));
  therapyBreathButton.classList.remove("phase-inhale", "phase-hold", "phase-exhale");
  therapyBreathButton.classList.add(state.className);
  document.querySelectorAll(".breath-steps span").forEach((step, index) => {
    step.classList.toggle("active", index === therapyBreathIndex);
  });
}

if (therapyBreathButton) {
  renderTherapyBreath();
  setInterval(() => {
    therapyBreathRemaining -= 1;
    if (therapyBreathRemaining <= 0) {
      therapyBreathIndex = (therapyBreathIndex + 1) % therapyBreathStates.length;
      therapyBreathRemaining = therapyBreathStates[therapyBreathIndex].seconds;
    }
    renderTherapyBreath();
  }, 1000);

  therapyBreathButton.addEventListener("click", () => {
    stabilizePhone.classList.add("completed");
    stressLabel.textContent = "38%";
    stressFill.style.width = "38%";
    dbtMessage.textContent = "지금 이 순간, 잘 견디고 계세요.";
  });
}

const emotionCopy = {
  sad: "우울이 올라와도, 지금 알아차린 것만으로 충분해요.",
  anger: "분노도 슬픔의 한 모양일 수 있어요.",
  relief: "안도감이 함께 있어도 이상한 게 아니에요.",
  longing: "그리움에 이름을 붙이면 조금 덜 혼자가 돼요.",
  numb: "무감각도 마음이 쉬려는 방식일 수 있어요."
};

if (emotionButtons.length) {
  emotionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      emotionButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      const emotion = button.dataset.emotion;
      const label = button.dataset.label;
      awarenessRoom.className = `awareness-room emotion-${emotion}`;
      awarenessRoomCopy.textContent = emotionCopy[emotion];
      emotionLogLabel.textContent = `${label} 선택됨`;
    });
  });
}

if (reframeButton) {
  reframeButton.addEventListener("click", () => {
    compassionPhone.classList.add("reframed");
    compassionSceneCopy.textContent = "최선을 다했다는 걸, 버나드는 알고 있어요.";
  });
}

const valueMissions = {
  health: {
    title: "10분 산책하기",
    copy: "Health Connect 걸음수 목표 1,200보와 연결됩니다.",
    sync: "오늘 3,824 걸음 중 산책 리듬을 버나드 State에 반영",
    room: "오늘, 내가 소중히 여기는 것에 한 걸음",
    progress: "58%"
  },
  relation: {
    title: "고마웠던 사람에게 짧은 안부 보내기",
    copy: "관계 회복 미션은 오늘의 정서 로그에 함께 기록됩니다.",
    sync: "사회적 연결 미션 완료 시 고립감 체크 흐름에 반영",
    room: "슬픔을 나눌 수 있는 관계에 작은 문을 열어요.",
    progress: "44%"
  },
  routine: {
    title: "저녁 루틴 하나만 지키기",
    copy: "수면 준비 알림과 연결되어 오늘의 안정 리듬을 만듭니다.",
    sync: "수면 시간 요약값과 루틴 완료 여부를 함께 확인",
    room: "일상이 아주 작게 돌아와도 회복의 신호예요.",
    progress: "66%"
  },
  memory: {
    title: "좋았던 기억 한 문장 남기기",
    copy: "추억 기록은 의미 재구성 단계의 타임라인으로 이어집니다.",
    sync: "기억 카드 1개가 이후 Level 6 회고 자료로 저장",
    room: "함께한 시간은 사라지지 않고 다음 페이지가 돼요.",
    progress: "52%"
  }
};

if (valueButtons.length) {
  valueButtons.forEach((button) => {
    button.addEventListener("click", () => {
      valueButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      const value = button.dataset.value;
      const mission = valueMissions[value];
      missionTitle.textContent = mission.title;
      missionCopy.textContent = mission.copy;
      missionSync.textContent = mission.sync;
      missionProgress.style.width = mission.progress;
      acceptanceRoom.className = `acceptance-room value-${value}`;
      acceptanceRoomCopy.textContent = mission.room;
    });
  });
}

if (insightModes.length) {
  insightModes.forEach((button) => {
    button.addEventListener("click", () => {
      insightModes.forEach((item) => item.classList.remove("active"));
      insightPanels.forEach((panel) => {
        panel.classList.toggle("active", panel.dataset.insightPanel === button.dataset.insight);
      });
      button.classList.add("active");
    });
  });
}

if (pauseButton) {
  pauseButton.addEventListener("click", () => {
    const paused = insightPhone.classList.toggle("paused");
    pauseButton.textContent = paused ? "다시 시작" : "일시정지";
  });
}

const meaningChapters = {
  care: {
    title: "나를 돌보는 루틴 만들기",
    copy: "오늘의 나는 버나드를 돌보던 마음으로 나 자신에게도 물을 건넬 수 있어요."
  },
  courage: {
    title: "두려운 마음에도 곁에 있기",
    copy: "마지막까지 함께하려 했던 용기는 앞으로의 관계에서도 작은 빛이 될 수 있어요."
  },
  routine: {
    title: "작은 일상을 다시 사랑하기",
    copy: "산책길, 밥그릇, 아침 인사가 남긴 리듬을 오늘의 나에게 맞게 이어갈 수 있어요."
  }
};

if (timelineItems.length) {
  timelineItems.forEach((button) => {
    button.addEventListener("click", () => {
      timelineItems.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      const chapter = meaningChapters[button.dataset.meaning];
      chapterTitle.textContent = chapter.title;
      chapterCopy.textContent = chapter.copy;
      meaningPhone.classList.remove("completed");
    });
  });
}

if (meaningCompleteButton) {
  meaningCompleteButton.addEventListener("click", () => {
    meaningPhone.classList.add("completed");
  });
}

const memorials = {
  mong: {
    region: "서울 마포 · 1.2km",
    name: "몽이 · 말티즈 · 14년",
    feature: "긴 산책길을 좋아했고, 처음 보는 사람에게도 조용히 꼬리를 흔들던 아이였어요.",
    service: "포포즈 반려동물 장례식장",
    meta: "보호자 작성 · 장례 증명 확인"
  },
  luna: {
    region: "서울 서대문 · 2.4km",
    name: "루나 · 푸들 · 11년",
    feature: "비 오는 날 창가에 앉아 가족을 기다리던 다정한 아이였어요.",
    service: "하늘문 반려동물 추모공원",
    meta: "보호자 작성 · 장례서비스 등록"
  },
  bomi: {
    region: "서울 용산 · 2.9km",
    name: "보미 · 시바견 · 9년",
    feature: "짧은 산책도 꼭 같은 길로 걷고 싶어 하던 씩씩한 아이였어요.",
    service: "마음길 펫 장례센터",
    meta: "보호자 작성 · 지역 노출 동의"
  }
};

if (memorialMarkers.length) {
  memorialMarkers.forEach((marker) => {
    marker.addEventListener("click", () => {
      memorialMarkers.forEach((item) => item.classList.remove("active"));
      marker.classList.add("active");
      const data = memorials[marker.dataset.memorial];
      memorialRegion.textContent = data.region;
      memorialName.textContent = data.name;
      memorialFeature.textContent = data.feature;
      memorialService.textContent = data.service;
      memorialMeta.textContent = data.meta;
    });
  });
}

const sampleFuneralServices = [
  { name: "포포즈 반려동물 장례식장", region: "서울 마포", service: "장례식장 · 화장 · 봉안", address: "서울 마포구 월드컵로", phone: "02-000-1004" },
  { name: "하늘문 반려동물 추모공원", region: "서울 서대문", service: "추모관 · 개별화장", address: "서울 서대문구 연희로", phone: "02-000-2020" },
  { name: "마음길 펫 장례센터", region: "서울 용산", service: "장례상담 · 화장", address: "서울 용산구 한강대로", phone: "02-000-3030" },
  { name: "별숲 반려동물 장묘", region: "경기 성남", service: "화장 · 유골함", address: "경기 성남시 분당구", phone: "031-000-4040" },
  { name: "루미나 펫 메모리얼", region: "경기 고양", service: "장례식장 · 추모앨범", address: "경기 고양시 덕양구", phone: "031-000-5050" }
];

function normalizeFuneralItem(item) {
  const name = item.bplcNm || item.bizplcNm || item.companyNm || item.entrpsNm || item.name || item.업체명 || item.사업장명 || "업체명 미상";
  const address = item.rdnWhlAddr || item.siteWhlAddr || item.addr || item.address || item.소재지도로명주소 || item.소재지지번주소 || item.소재지 || item.주소 || "";
  const region = item.ctprvnNm || item.signguNm || item.region || item.지역 || address.split(" ").slice(0, 2).join(" ") || "지역 미상";
  const service = item.bsnsCondNm || item.service || item.업종 || item.장례서비스 || "반려동물 장묘업";
  const phone = item.telNo || item.phone || item.전화번호 || "";
  return { ...item, name, region, service, address, phone };
}

function extractFuneralItems(payload) {
  if (Array.isArray(payload)) return payload;
  if (payload?.response?.body?.items?.item) return Array.isArray(payload.response.body.items.item) ? payload.response.body.items.item : [payload.response.body.items.item];
  if (payload?.body?.items) return Array.isArray(payload.body.items) ? payload.body.items : [payload.body.items];
  if (payload?.items) return Array.isArray(payload.items) ? payload.items : [payload.items];
  if (payload?.data) return Array.isArray(payload.data) ? payload.data : [payload.data];
  return [];
}

async function fetchFuneralServices(keyword) {
  if (!PET_FUNERAL_API_ENDPOINT) {
    funeralApiNote.textContent = "공공데이터 End Point URL을 PET_FUNERAL_API_ENDPOINT에 넣으면 실제 API로 조회됩니다. 현재는 샘플 데이터로 표시 중입니다.";
    return sampleFuneralServices;
  }

  const url = new URL(PET_FUNERAL_API_ENDPOINT);
  url.searchParams.set("ServiceKey", PET_FUNERAL_API_SERVICE_KEY);
  url.searchParams.set("serviceKey", PET_FUNERAL_API_SERVICE_KEY);
  url.searchParams.set("pageNo", "1");
  url.searchParams.set("numOfRows", "100");
  url.searchParams.set("type", "json");
  if (keyword) url.searchParams.set("keyword", keyword);

  try {
    const response = await fetch(url.toString());
    const text = await response.text();
    const payload = text.trim().startsWith("<")
      ? { data: [...new DOMParser().parseFromString(text, "text/xml").querySelectorAll("item")].map((node) => Object.fromEntries([...node.children].map((child) => [child.tagName, child.textContent]))) }
      : JSON.parse(text);
    funeralApiNote.textContent = "공공데이터 API 조회 결과를 표시 중입니다.";
    return extractFuneralItems(payload).map(normalizeFuneralItem);
  } catch (error) {
    funeralApiNote.textContent = "API 호출에 실패해 샘플 데이터로 표시 중입니다. End Point URL과 CORS 허용 여부를 확인하세요.";
    return sampleFuneralServices;
  }
}

function renderFuneralDashboard(items, keyword = "") {
  const lowerKeyword = keyword.trim().toLowerCase();
  const filtered = items
    .map(normalizeFuneralItem)
    .filter((item) => !lowerKeyword || [item.name, item.region, item.service, item.address].join(" ").toLowerCase().includes(lowerKeyword));
  const regionCounts = filtered.reduce((acc, item) => {
    acc[item.region] = (acc[item.region] || 0) + 1;
    return acc;
  }, {});

  funeralTotal.textContent = String(filtered.length);
  funeralRegionCount.textContent = String(Object.keys(regionCounts).length);
  funeralActiveCount.textContent = String(filtered.filter((item) => item.service.includes("장") || item.service.includes("화장") || item.service.includes("묘")).length);
  funeralTableBody.innerHTML = filtered.slice(0, 20).map((item) => `
    <tr>
      <td>${item.name}</td>
      <td>${item.region}</td>
      <td>${item.service}</td>
    </tr>
  `).join("") || `<tr><td colspan="3">검색 결과가 없습니다.</td></tr>`;
}

const aggregateFuneralServices = [
  { region: "서울", businessCount: 1, percent: 1.2, funeralFacility: 0, enshrineFacility: 0, cremationFacility: 1, dryingFacility: 0, workers: 5 },
  { region: "부산", businessCount: 3, percent: 3.6, funeralFacility: 3, enshrineFacility: 3, cremationFacility: 3, dryingFacility: 0, workers: 3 },
  { region: "대구", businessCount: 2, percent: 2.4, funeralFacility: 2, enshrineFacility: 1, cremationFacility: 1, dryingFacility: 0, workers: 6 },
  { region: "인천", businessCount: 2, percent: 2.4, funeralFacility: 1, enshrineFacility: 2, cremationFacility: 2, dryingFacility: 0, workers: 20 },
  { region: "광주", businessCount: 1, percent: 1.2, funeralFacility: 1, enshrineFacility: 0, cremationFacility: 0, dryingFacility: 0, workers: 2 },
  { region: "울산", businessCount: 2, percent: 2.4, funeralFacility: 2, enshrineFacility: 1, cremationFacility: 2, dryingFacility: 0, workers: 3 },
  { region: "세종", businessCount: 2, percent: 2.4, funeralFacility: 2, enshrineFacility: 2, cremationFacility: 2, dryingFacility: 0, workers: 6 },
  { region: "경기", businessCount: 31, percent: 37.3, funeralFacility: 28, enshrineFacility: 25, cremationFacility: 31, dryingFacility: 0, workers: 214 },
  { region: "강원", businessCount: 3, percent: 3.6, funeralFacility: 3, enshrineFacility: 3, cremationFacility: 3, dryingFacility: 0, workers: 8 },
  { region: "충북", businessCount: 5, percent: 6, funeralFacility: 4, enshrineFacility: 5, cremationFacility: 5, dryingFacility: 0, workers: 10 },
  { region: "충남", businessCount: 4, percent: 4.8, funeralFacility: 4, enshrineFacility: 3, cremationFacility: 4, dryingFacility: 0, workers: 10 },
  { region: "전북", businessCount: 6, percent: 7.2, funeralFacility: 6, enshrineFacility: 5, cremationFacility: 5, dryingFacility: 0, workers: 20 },
  { region: "전남", businessCount: 4, percent: 4.8, funeralFacility: 4, enshrineFacility: 4, cremationFacility: 3, dryingFacility: 1, workers: 13 },
  { region: "경북", businessCount: 8, percent: 9.6, funeralFacility: 8, enshrineFacility: 7, cremationFacility: 8, dryingFacility: 1, workers: 33 },
  { region: "경남", businessCount: 9, percent: 10.8, funeralFacility: 9, enshrineFacility: 9, cremationFacility: 9, dryingFacility: 0, workers: 25 }
];

normalizeFuneralItem = function normalizeFuneralItemFromAggregate(item) {
  const businessCount = Number(item.businessCount ?? item["동물장묘업(업체 수)"] ?? item.count ?? 0);
  const funeralFacility = Number(item.funeralFacility ?? item["장례시설"] ?? 0);
  const enshrineFacility = Number(item.enshrineFacility ?? item["봉안시설"] ?? 0);
  const cremationFacility = Number(item.cremationFacility ?? item["화장시설"] ?? 0);
  const dryingFacility = Number(item.dryingFacility ?? item["건조장"] ?? 0);
  const workers = Number(item.workers ?? item["종사자수(명)"] ?? 0);
  const address = item.address || item["소재지도로명주소"] || item["소재지지번주소"] || item.rdnWhlAddr || item.siteWhlAddr || "";
  const region = item.region || item["지역"] || address.split(" ").slice(0, 2).join(" ") || "지역 미상";
  const service = [
    `장례 ${funeralFacility}`,
    `봉안 ${enshrineFacility}`,
    `화장 ${cremationFacility}`,
    `건조 ${dryingFacility}`
  ].join(" · ");

  return {
    region,
    address,
    businessCount,
    percent: Number(item.percent ?? item["백분율"] ?? 0),
    funeralFacility,
    enshrineFacility,
    cremationFacility,
    dryingFacility,
    workers,
    service,
    name: item.name || `${region} 반려동물 장묘업 현황`
  };
};

fetchFuneralServices = async function fetchFuneralServicesFromProxy(keyword) {
  if (window.BERNARD_STATIC_DATA?.funeralServices?.length) {
    funeralApiNote.textContent = "포함된 정적 데이터 파일을 읽어 표시 중입니다.";
    return window.BERNARD_STATIC_DATA.funeralServices;
  }

  try {
    const response = await fetch(PET_FUNERAL_DATA_URL);
    if (!response.ok) throw new Error(`Static data failed: ${response.status}`);
    funeralApiNote.textContent = "정적 데이터 파일을 읽어 표시 중입니다.";
    return await response.json();
  } catch (error) {
    funeralApiNote.textContent = "정적 데이터 파일을 불러오지 못해 내장 집계 데이터로 표시 중입니다.";
    return aggregateFuneralServices;
  }
};

renderFuneralDashboard = function renderAggregateFuneralDashboard(items, keyword = "") {
  const lowerKeyword = keyword.trim().toLowerCase();
  const filtered = items
    .map(normalizeFuneralItem)
    .filter((item) => {
      const haystack = [
        item.region,
        item.address,
        item["소재지도로명주소"],
        item["소재지지번주소"],
        item.name,
        item.service,
        String(item.businessCount)
      ].join(" ");
      return matchesSearchText(haystack, keyword);
    });
  const totalBusinesses = filtered.reduce((sum, item) => sum + item.businessCount, 0);
  const regionCount = new Set(filtered.map((item) => item.region)).size;

  funeralTotal.textContent = String(totalBusinesses);
  funeralRegionCount.textContent = String(regionCount);
  funeralActiveCount.textContent = String(totalBusinesses);
  funeralTableBody.innerHTML = filtered.slice(0, 20).map((item) => `
    <tr>
      <td>${item.region}</td>
      <td>${item.businessCount}개</td>
      <td>${item.service} · 종사자 ${item.workers}명</td>
    </tr>
  `).join("") || `<tr><td colspan="3">검색 결과가 없습니다.</td></tr>`;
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

function expandRegionKeywords(keyword) {
  const trimmed = keyword.trim().toLowerCase();
  if (!trimmed) return [];

  const aliases = regionSearchAliases[trimmed] || [trimmed];
  return [...new Set([trimmed, ...aliases.map((alias) => alias.toLowerCase())])];
}

function matchesSearchText(text, keyword) {
  const keywords = expandRegionKeywords(keyword);
  if (!keywords.length) return true;
  const haystack = text.toLowerCase();
  return keywords.some((item) => haystack.includes(item));
}

async function searchFuneralDashboard() {
  const keyword = funeralRegionTags.find((tag) => tag.classList.contains("active"))?.dataset.region || "서울";
  const items = await fetchFuneralServices(keyword);
  renderFuneralDashboard(items, keyword);
}

if (funeralRegionTags.length) {
  funeralRegionTags.forEach((tag) => {
    tag.addEventListener("click", () => {
      funeralRegionTags.forEach((item) => item.classList.remove("active"));
      tag.classList.add("active");
      searchFuneralDashboard();
    });
  });
  searchFuneralDashboard();
}

const fallbackHealthCenters = [
  {
    name: "서울시정신건강복지센터",
    category: "정신보건",
    region: "서울특별시",
    address: "서울특별시 중구",
    work: "정신건강상담 · 자살예방 · 지역사회 연계",
    phone: "02-000-0000",
    staffCount: 8,
    doctorCount: 1,
    nurseCount: 3,
    socialWorkerCount: 4,
    operator: "서울특별시"
  },
  {
    name: "경기도정신건강복지센터",
    category: "정신보건",
    region: "경기도",
    address: "경기도 수원시",
    work: "정신건강증진 · 위기상담 · 상담기관 안내",
    phone: "031-000-0000",
    staffCount: 12,
    doctorCount: 1,
    nurseCount: 5,
    socialWorkerCount: 6,
    operator: "경기도"
  }
];

function normalizeHealthCenter(item) {
  const address = item.address || item["소재지도로명주소"] || item.rdnmadr || item["소재지지번주소"] || item.lnmadr || "";
  const region = item.region || address.split(" ").slice(0, 2).join(" ") || item["제공기관명"] || item.insttNm || "지역 미상";
  const doctorCount = Number(item.doctorCount ?? item["의사수"] ?? item.doctrCo ?? 0) || 0;
  const nurseCount = Number(item.nurseCount ?? item["간호사수"] ?? item.nurseCo ?? 0) || 0;
  const socialWorkerCount = Number(item.socialWorkerCount ?? item["사회복지사수"] ?? item.scrcsCo ?? 0) || 0;
  const nutritionistCount = Number(item.nutritionistCount ?? item["영양사수"] ?? item.ntrstCo ?? 0) || 0;
  const staffCount = Number(item.staffCount ?? (doctorCount + nurseCount + socialWorkerCount + nutritionistCount)) || 0;

  return {
    name: item.name || item["건강증진센터명"] || item.hpCnterNm || "센터명 미상",
    category: item.category || item["건강증진센터구분"] || item.hpCnterSe || "구분 미상",
    region,
    address,
    latitude: Number(item.latitude ?? item["위도"] ?? 0) || 0,
    longitude: Number(item.longitude ?? item["경도"] ?? 0) || 0,
    work: item.work || item["건강증진업무내용"] || item.hpCnterJob || "",
    phone: item.phone || item["운영기관전화번호"] || item.operPhoneNumber || item["관리기관전화번호"] || item.phoneNumber || "",
    operator: item.operator || item["운영기관명"] || item.operInstitutionNm || item["관리기관명"] || item.institutionNm || "",
    startTime: item.startTime || item["운영시작시각"] || item.operOpenHhmm || "",
    endTime: item.endTime || item["운영종료시각"] || item.operColseHhmm || "",
    closedDays: item.closedDays || item["휴무일정보"] || item.rstdeInfo || "",
    staffCount,
    doctorCount,
    nurseCount,
    socialWorkerCount
  };
}

function extractHealthCenterItems(payload) {
  if (Array.isArray(payload)) return payload;
  if (payload?.response?.body?.items?.item) {
    return Array.isArray(payload.response.body.items.item)
      ? payload.response.body.items.item
      : [payload.response.body.items.item];
  }
  if (Array.isArray(payload?.response?.body?.items)) return payload.response.body.items;
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
}

normalizeHealthCenter = function normalizeStaticHealthCenter(item) {
  const address = item.address || item.roadAddress || item.lotAddress || "";
  const region = item.region || address.split(" ").slice(0, 2).join(" ") || item.provider || item.manager || "지역 미상";
  const doctorCount = Number(item.doctorCount ?? item.raw?.["의사수"] ?? 0) || 0;
  const nurseCount = Number(item.nurseCount ?? item.raw?.["간호사수"] ?? 0) || 0;
  const socialWorkerCount = Number(item.socialWorkerCount ?? item.raw?.["사회복지사수"] ?? 0) || 0;
  const nutritionistCount = Number(item.nutritionistCount ?? item.raw?.["영양사수"] ?? 0) || 0;
  const staffCount = Number(item.staffCount ?? (doctorCount + nurseCount + socialWorkerCount + nutritionistCount)) || 0;

  return {
    name: item.name || "센터명 미상",
    category: item.category || item.centerType || "구분 미상",
    region,
    address,
    latitude: Number(item.latitude ?? 0) || 0,
    longitude: Number(item.longitude ?? 0) || 0,
    work: item.work || item.programs || "",
    phone: item.phone || item.managerPhone || "",
    operator: item.operator || item.manager || item.provider || "",
    startTime: item.startTime || item.openTime || "",
    endTime: item.endTime || item.closeTime || "",
    closedDays: item.closedDays || "",
    staffCount,
    doctorCount,
    nurseCount,
    socialWorkerCount
  };
};

async function fetchHealthCenters(keyword) {
  if (window.BERNARD_STATIC_DATA?.healthCenters?.length) {
    counselApiNote.textContent = "포함된 정적 데이터 파일을 읽어 표시 중입니다.";
    return window.BERNARD_STATIC_DATA.healthCenters;
  }

  try {
    const response = await fetch(HEALTH_CENTER_DATA_URL);
    if (!response.ok) throw new Error(`Static data failed: ${response.status}`);
    counselApiNote.textContent = "정적 데이터 파일을 읽어 표시 중입니다.";
    return await response.json();
  } catch (error) {
    counselApiNote.textContent = "정적 데이터 파일을 불러오지 못해 내장 상담센터 데이터로 표시 중입니다.";
    return fallbackHealthCenters;
  }
}

function renderCounselDashboard(items, keyword = "") {
  const filtered = items
    .map(normalizeHealthCenter)
    .filter((item) => {
      const haystack = [item.region, item.address, item.name, item.category, item.work, item.operator].join(" ");
      return matchesSearchText(haystack, keyword);
    });
  const regionCounts = filtered.reduce((acc, item) => {
    acc[item.region] = (acc[item.region] || 0) + 1;
    return acc;
  }, {});
  const staffTotal = filtered.reduce((sum, item) => sum + item.staffCount, 0);

  counselTotal.textContent = String(filtered.length);
  counselRegionCount.textContent = String(Object.keys(regionCounts).length);
  counselStaffCount.textContent = String(staffTotal);
  counselTableBody.innerHTML = filtered.slice(0, 30).map((item) => `
    <tr>
      <td><strong>${item.name}</strong><br><span>${item.category}</span></td>
      <td>${item.region}<br><span>${item.address}</span></td>
      <td>${item.phone || "전화번호 확인 필요"}<br><span>${item.work || item.operator}</span></td>
    </tr>
  `).join("") || `<tr><td colspan="3">검색 결과가 없습니다.</td></tr>`;
}

async function searchCounselDashboard() {
  const keyword = counselRegionTags.find((tag) => tag.classList.contains("active"))?.dataset.region || "서울";
  const items = await fetchHealthCenters(keyword);
  renderCounselDashboard(items, keyword);
}

if (counselRegionTags.length) {
  counselRegionTags.forEach((tag) => {
    tag.addEventListener("click", () => {
      counselRegionTags.forEach((item) => item.classList.remove("active"));
      tag.classList.add("active");
      searchCounselDashboard();
    });
  });
  searchCounselDashboard();
}

counselLinks.forEach((button) => {
  button.addEventListener("click", () => {
    if (!counselingDashboard || !wellbeingCounselSlot) return;
    wellbeingCounselSlot.appendChild(counselingDashboard);
    counselingDashboard.classList.add("open");
    searchCounselDashboard();
    counselingDashboard.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});

function distanceKm(from, to) {
  const earthRadiusKm = 6371;
  const dLat = ((to.latitude - from.latitude) * Math.PI) / 180;
  const dLon = ((to.longitude - from.longitude) * Math.PI) / 180;
  const lat1 = (from.latitude * Math.PI) / 180;
  const lat2 = (to.latitude * Math.PI) / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.sin(dLon / 2) ** 2 * Math.cos(lat1) * Math.cos(lat2);
  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

async function showNearbyCenters(position) {
  const userLocation = {
    latitude: position.coords.latitude,
    longitude: position.coords.longitude
  };
  const payload = window.BERNARD_STATIC_DATA?.healthCenters?.length
    ? window.BERNARD_STATIC_DATA.healthCenters
    : await fetch(HEALTH_CENTER_DATA_URL).then((response) => response.json());
  const centers = (Array.isArray(payload) ? payload : payload.items || [])
    .map(normalizeHealthCenter)
    .filter((center) => center.latitude && center.longitude)
    .map((center) => ({ ...center, distance: distanceKm(userLocation, center) }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 3);

  localCenterStatus.textContent = "현재 위치 기준 가까운 공공 정신건강센터 후보입니다.";
  localCenterList.innerHTML = centers.map((center) => `
    <article>
      <strong>${center.name}</strong>
      <span>${center.region} · ${center.distance.toFixed(1)}km</span>
      <p>${center.phone || "전화번호 확인 필요"} · ${center.address}</p>
    </article>
  `).join("") || "<p>좌표가 있는 센터 데이터를 찾지 못했어요.</p>";
}

if (localCenterButton) {
  localCenterButton.addEventListener("click", () => {
    localCenterPanel?.classList.add("open");
    if (!navigator.geolocation) {
      localCenterStatus.textContent = "이 브라우저에서는 GPS 위치 권한을 사용할 수 없습니다.";
      return;
    }

    localCenterStatus.textContent = "위치 권한을 요청하고 있어요.";
    navigator.geolocation.getCurrentPosition(
      (position) => {
        showNearbyCenters(position).catch(() => {
          localCenterStatus.textContent = "가까운 센터 데이터를 불러오지 못했습니다. 잠시 후 다시 시도해주세요.";
        });
      },
      () => {
        localCenterStatus.textContent = "위치 권한이 허용되지 않았습니다. 앱에서는 지역 해시태그 상담센터 목록으로 대신 안내합니다.";
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 }
    );
  });
}

if (petlossConsultButton) {
  petlossConsultButton.addEventListener("click", () => {
    petlossConsultForm?.classList.toggle("open");
  });
}

if (petlossConsultForm) {
  petlossConsultForm.addEventListener("submit", (event) => {
    event.preventDefault();
    petlossConsultDone.textContent = "상담 요청이 임시 저장되었습니다. 실제 서비스에서는 상담사가 앱 밖에서 연락할 수 있도록 안전하게 전달됩니다.";
  });
}

updateRecommendation();
