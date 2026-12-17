export type Level = "beginner" | "expert";
export type Category = "전체" | "AI·디지털" | "경제·생활" | "사회·환경";
export type Panel = {
  title: string;
  text: string;
  scene:
    | "compare"
    | "award"
    | "question"
    | "growth"
    | "robot"
    | "check"
    | "shop"
    | "coins"
    | "earth"
    | "tree";
};
export type Term = {
  id: string;
  name: string;
  english: string;
  aliases: string[];
  category: Exclude<Category, "전체">;
  definition: string;
  color: string;
  icon: string;
  beginner: string;
  expert: string;
  example: string;
  caution: string;
  source: { name: string; url: string };
  comic?: Record<Level, Panel[]>;
};
export const categories: Category[] = [
  "전체",
  "AI·디지털",
  "경제·생활",
  "사회·환경",
];
export const terms: Term[] = [
  {
    id: "sota",
    name: "SOTA",
    english: "State-of-the-Art",
    aliases: ["소타", "state of the art"],
    category: "AI·디지털",
    color: "mint",
    icon: "award",
    definition: "특정 분야에서 현재 가장 앞선 기술이나 성과의 수준.",
    beginner:
      "같은 시험을 본 여러 번역 프로그램 중 지금 가장 좋은 결과를 낸 프로그램을 떠올려 보세요. 그 분야에서 현재 가장 앞선 수준을 SOTA라고 해요. 새로운 기술이 나오면 바뀔 수 있어요.",
    expert:
      "SOTA는 특정 분야에서 현재 가장 앞선 기술·성과의 수준을 뜻합니다. AI에서는 특정 과제와 평가 조건에서 기존 최고 성능을 넘어섰다는 맥락으로 자주 쓰입니다. 벤치마크의 범위와 측정 시점을 함께 확인해야 합니다.",
    example: "이 모델은 해당 번역 평가에서 SOTA 수준의 성능을 달성했다.",
    caution:
      "가장 최신이라는 이유만으로 SOTA는 아닙니다. 특정 평가의 최고 성능이 모든 상황에서 최고의 선택을 뜻하지도 않습니다.",
    source: {
      name: "Cambridge Dictionary · state-of-the-art",
      url: "https://dictionary.cambridge.org/dictionary/english/state-of-the-art",
    },
    comic: {
      beginner: [
        {
          title: "누가 가장 잘할까?",
          text: "친구들이 세 번역 프로그램에 똑같은 문제를 냈어요.",
          scene: "compare",
        },
        {
          title: "같은 기준으로 비교해요",
          text: "속도가 아니라 번역의 정확도를 같은 기준으로 살펴봐요.",
          scene: "check",
        },
        {
          title: "지금 가장 앞선 수준!",
          text: "현재 가장 좋은 결과를 낸 기술. 이 수준을 SOTA라고 해요.",
          scene: "award",
        },
        {
          title: "왕관은 바뀔 수 있어요",
          text: "더 뛰어난 기술이 나오면 새로운 SOTA가 등장해요.",
          scene: "growth",
        },
      ],
      expert: [
        {
          title: "“우리 모델은 SOTA입니다”",
          text: "AI 기업의 성능 발표. 무엇을 기준으로 한 주장일까요?",
          scene: "robot",
        },
        {
          title: "평가 조건부터 확인",
          text: "어떤 과제, 데이터, 지표에서 비교했는지 확인합니다.",
          scene: "check",
        },
        {
          title: "해당 분야의 현재 최고 수준",
          text: "같은 평가 조건에서 기존 최고 성능을 넘어섰습니다.",
          scene: "award",
        },
        {
          title: "최고 성능 ≠ 최적의 선택",
          text: "비용·속도·실제 사용 환경에서도 적합한지 따져야 합니다.",
          scene: "coins",
        },
      ],
    },
  },
  {
    id: "hallucination",
    name: "할루시네이션",
    english: "Hallucination",
    aliases: ["환각", "AI 환각"],
    category: "AI·디지털",
    color: "lilac",
    icon: "sparkles",
    definition:
      "AI가 사실이 아니거나 근거 없는 내용을 그럴듯하게 생성하는 현상.",
    beginner:
      "AI가 자신 있게 대답해도 틀릴 수 있어요. 실제로 없는 책 제목이나 사건을 사실처럼 이야기하는 것이 그 예예요.",
    expert:
      "생성형 AI의 출력이 사실이나 제공된 근거에 부합하지 않는 현상입니다. 자연스러운 문장이나 높은 자신감은 정확성의 증거가 아니며, 중요한 내용은 원 출처로 검증해야 합니다.",
    example:
      "AI가 소개한 논문이 실제로 존재하는지 확인해 할루시네이션을 걸러냈다.",
    caution: "AI가 의도를 갖고 거짓말한다는 뜻은 아닙니다.",
    source: {
      name: "IBM · AI hallucinations",
      url: "https://www.ibm.com/think/topics/ai-hallucinations",
    },
    comic: {
      beginner: [
        {
          title: "책 한 권 추천해 줘",
          text: "친구가 AI에게 우주에 관한 책을 물어봤어요.",
          scene: "question",
        },
        {
          title: "그럴듯한 대답",
          text: "AI는 제목과 작가까지 자신 있게 알려 줬어요.",
          scene: "robot",
        },
        {
          title: "그런데 없는 책?",
          text: "도서관에서 확인하니 실제로 존재하지 않는 책이었어요.",
          scene: "check",
        },
        {
          title: "자신감보다 사실 확인",
          text: "그럴듯한 답도 틀릴 수 있어요. 중요한 내용은 확인해요.",
          scene: "award",
        },
      ],
      expert: [
        {
          title: "보고서에 AI 인용 추가",
          text: "모델이 논문 제목과 연구 결과를 생성했습니다.",
          scene: "robot",
        },
        {
          title: "출처의 실재 여부 확인",
          text: "학술 데이터베이스에서 원 논문을 찾습니다.",
          scene: "check",
        },
        {
          title: "근거 없는 생성 발견",
          text: "일부 제목과 인용 내용이 실제 자료와 일치하지 않습니다.",
          scene: "question",
        },
        {
          title: "검증 후 사용",
          text: "원문 대조와 사람의 검토로 오류 위험을 낮춥니다.",
          scene: "award",
        },
      ],
    },
  },
  {
    id: "inflation",
    name: "인플레이션",
    english: "Inflation",
    aliases: ["물가 상승", "물가상승"],
    category: "경제·생활",
    color: "peach",
    icon: "chart",
    definition: "전반적인 물가 수준이 지속적으로 오르는 현상.",
    beginner:
      "예전에는 만 원으로 장바구니를 가득 채웠는데 이제는 몇 개 못 사요. 여러 물건과 서비스의 가격이 계속 오르면 같은 돈으로 살 수 있는 것이 줄어들어요.",
    expert:
      "경제 전반의 재화·서비스 가격 수준이 지속적으로 상승하는 현상입니다. 소비자물가지수 등으로 측정하며, 개별 상품의 일시적인 가격 상승과는 구분합니다.",
    example: "인플레이션으로 같은 생활비의 구매력이 줄었다.",
    caution:
      "사과 한 품목의 가격이 올랐다고 곧바로 전반적인 인플레이션을 의미하지는 않습니다.",
    source: {
      name: "IMF · Inflation: Prices on the Rise",
      url: "https://www.imf.org/en/Publications/fandd/issues/Series/Back-to-Basics/Inflation",
    },
    comic: {
      beginner: [
        {
          title: "지난번에는 충분했는데",
          text: "같은 용돈을 들고 평소처럼 장을 보러 갔어요.",
          scene: "shop",
        },
        {
          title: "여러 가격이 올랐어요",
          text: "빵도 우유도, 여러 물건의 가격이 계속 올랐어요.",
          scene: "growth",
        },
        {
          title: "같은 돈, 작은 장바구니",
          text: "돈은 그대로인데 살 수 있는 물건은 줄었어요.",
          scene: "coins",
        },
        {
          title: "이것이 인플레이션",
          text: "전반적인 물가가 지속적으로 오르는 현상이에요.",
          scene: "check",
        },
      ],
      expert: [
        {
          title: "가격 변화를 관찰",
          text: "개별 가격이 아니라 여러 재화·서비스를 함께 봅니다.",
          scene: "shop",
        },
        {
          title: "물가지수로 측정",
          text: "대표 품목의 가격을 종합해 전반적 추세를 파악합니다.",
          scene: "growth",
        },
        {
          title: "실질 구매력 감소",
          text: "소득이 그대로라면 동일한 돈으로 살 수 있는 양이 줄어듭니다.",
          scene: "coins",
        },
        {
          title: "상승률과 수준은 달라요",
          text: "물가 상승률이 낮아져도 가격 수준은 계속 오를 수 있습니다.",
          scene: "check",
        },
      ],
    },
  },
  {
    id: "carbon-neutral",
    name: "탄소중립",
    english: "Carbon Neutrality",
    aliases: ["탄소 중립"],
    category: "사회·환경",
    color: "sage",
    icon: "leaf",
    definition:
      "배출한 이산화탄소와 제거·흡수한 양을 균형 있게 맞춰 순배출량을 0으로 만드는 것.",
    beginner:
      "내보내는 이산화탄소를 최대한 줄이고, 남은 양은 숲 등으로 흡수해 전체 균형을 맞추는 거예요.",
    expert:
      "정해진 범위와 기간에서 이산화탄소 배출과 제거가 균형을 이루는 상태입니다. 온실가스 전체의 순배출 제로와 용어 범위를 구분하고, 감축과 제거·상쇄의 품질을 확인해야 합니다.",
    example:
      "기업은 탄소중립 목표를 위해 배출 감축과 잔여 배출 제거 계획을 세웠다.",
    caution:
      "나무만 심으면 배출을 계속 늘려도 괜찮다는 뜻은 아닙니다. 배출 감축이 우선입니다.",
    source: {
      name: "European Parliament · Carbon neutrality",
      url: "https://www.europarl.europa.eu/topics/en/article/20190926STO62270/what-is-carbon-neutrality-and-how-can-it-be-achieved-by-2050",
    },
    comic: {
      beginner: [
        {
          title: "지구가 보내는 신호",
          text: "에너지를 쓰면서 이산화탄소가 배출돼요.",
          scene: "earth",
        },
        {
          title: "먼저 줄여요",
          text: "에너지를 아끼고 더 적게 배출하는 방법을 찾아요.",
          scene: "growth",
        },
        {
          title: "남은 양은 흡수해요",
          text: "숲을 가꾸는 등 이산화탄소를 흡수하는 방법도 써요.",
          scene: "tree",
        },
        {
          title: "균형을 맞추는 목표",
          text: "배출량과 흡수·제거량을 맞춰 순배출을 0으로 만들어요.",
          scene: "check",
        },
      ],
      expert: [
        {
          title: "배출 범위와 기준 설정",
          text: "어떤 활동과 기간을 포함하는지 먼저 정합니다.",
          scene: "earth",
        },
        {
          title: "실제 배출 감축 우선",
          text: "효율 향상과 에너지 전환 등으로 배출 자체를 줄입니다.",
          scene: "growth",
        },
        {
          title: "잔여 배출의 제거",
          text: "제거량의 측정 가능성과 지속성을 검증합니다.",
          scene: "tree",
        },
        {
          title: "순배출 균형 확인",
          text: "감축 실적과 잔여 배출·제거를 투명하게 공개합니다.",
          scene: "check",
        },
      ],
    },
  },
  {
    id: "algorithm",
    name: "알고리즘",
    english: "Algorithm",
    aliases: ["알고리듬"],
    category: "AI·디지털",
    color: "blue",
    icon: "network",
    definition: "문제를 해결하거나 목표를 달성하기 위해 정해 둔 단계와 규칙.",
    beginner:
      "라면을 끓일 때 물을 끓이고 면을 넣는 순서처럼, 일을 해결하는 순서와 방법이에요.",
    expert:
      "입력을 처리하여 결과를 얻는 절차와 규칙입니다. 정확성뿐 아니라 시간·공간 복잡도도 중요하며 AI에만 쓰이는 개념은 아닙니다.",
    example: "길 찾기 앱은 알고리즘으로 경로를 계산한다.",
    caution: "알고리즘이 모두 AI이거나 개인 맞춤 추천인 것은 아닙니다.",
    source: {
      name: "Britannica · Algorithm",
      url: "https://www.britannica.com/science/algorithm",
    },
  },
  {
    id: "opportunity-cost",
    name: "기회비용",
    english: "Opportunity Cost",
    aliases: ["기회 비용"],
    category: "경제·생활",
    color: "yellow",
    icon: "coins",
    definition: "어떤 선택으로 포기한 대안 중 가장 가치 있는 것의 가치.",
    beginner:
      "한 시간 동안 게임을 하기로 했다면, 그 시간에 할 수 있었던 가장 아쉬운 다른 활동의 가치가 기회비용이에요.",
    expert:
      "자원을 특정 용도에 사용하면서 포기하는 최선의 대안의 가치입니다. 명시적 지출뿐 아니라 시간이나 포기한 소득도 포함할 수 있습니다.",
    example: "진학을 결정할 때 학비뿐 아니라 일을 했다면 얻을 소득도 고려했다.",
    caution: "포기한 모든 대안의 가치를 합산하는 것이 아닙니다.",
    source: {
      name: "Britannica · Opportunity cost",
      url: "https://www.britannica.com/money/opportunity-cost",
    },
  },
  {
    id: "api",
    name: "API",
    english: "Application Programming Interface",
    aliases: ["에이피아이"],
    category: "AI·디지털",
    color: "blue",
    icon: "code",
    definition:
      "소프트웨어가 다른 소프트웨어의 기능이나 데이터를 이용하도록 정한 인터페이스.",
    beginner:
      "식당 메뉴판처럼 무엇을 요청할 수 있고 어떻게 요청해야 하는지 알려 주는 약속이에요.",
    expert:
      "소프트웨어 구성 요소 간 상호작용 규약입니다. 웹 API는 HTTP로 제공될 수 있지만 API가 반드시 인터넷 통신을 의미하는 것은 아닙니다.",
    example: "날씨 앱이 기상 정보 API로 데이터를 가져온다.",
    caution:
      "API가 공개되어 있어도 무제한·무료 이용이나 데이터 재배포가 허용된다는 뜻은 아닙니다.",
    source: {
      name: "MDN · API",
      url: "https://developer.mozilla.org/en-US/docs/Glossary/API",
    },
  },
  {
    id: "greenwashing",
    name: "그린워싱",
    english: "Greenwashing",
    aliases: ["위장 환경주의"],
    category: "사회·환경",
    color: "sage",
    icon: "leaf",
    definition:
      "환경에 미치는 영향이나 친환경성을 실제보다 좋게 보이도록 오도하는 행위.",
    beginner:
      "겉에는 친환경이라고 쓰여 있지만 실제 근거가 부족하거나 중요한 문제를 숨기는 경우예요.",
    expert:
      "제품·조직의 환경 관련 주장을 과장하거나 중요한 정보를 누락해 친환경적이라는 오해를 유발하는 행위입니다. 주장 범위와 검증 가능한 근거를 살펴야 합니다.",
    example: "기업의 친환경 광고에 구체적인 근거가 있는지 확인했다.",
    caution: "친환경 광고라는 이유만으로 그린워싱이라고 단정해서는 안 됩니다.",
    source: {
      name: "United Nations · Greenwashing",
      url: "https://www.un.org/en/climatechange/science/climate-issues/greenwashing",
    },
  },
    {
    id: "slopaganda",
    name: "슬로파간다",
    english: "Slopaganda",
    aliases: ["슬롭파간다", "slop propaganda", "AI 선전물"],
    category: "AI·디지털",
    color: "peach",
    icon: "sparkles",
    definition:
      "생성형 AI로 싸고 빠르게 대량으로 만들어 주로 소셜 미디어로 퍼뜨리는 저품질 선전물.",
    beginner:
      "AI로 뚝딱 만든 엉성한 그림이나 영상이 SNS에 잔뜩 올라올 때가 있죠. 그게 사람들을 특정한 생각으로 몰아가려고 만든 거라면 슬로파간다예요. AI가 만든 질 낮은 콘텐츠를 뜻하는 '슬롭'과 선전을 뜻하는 '프로파간다'를 합친 말이에요. 가짜인 게 뻔해 보여도 자꾸 보면 마음이 흔들릴 수 있어요.",
    expert:
      "slop(AI가 만든 저품질 콘텐츠)과 propaganda를 합친 말로, 옥스퍼드 사전은 '생성형 AI로 제작되어 특히 소셜 미디어로 널리 유포되는 저품질 선전물'로 정의합니다. 1920년대에는 엉성한 선전을 가리키는 말이었지만, 생성형 AI가 등장하면서 정치적 메시지를 자동으로 대량 생산하고 퍼뜨리는 현상을 뜻하게 됐습니다. 정교함보다 양과 속도, 감정적 반응에 기대는 것이 특징입니다.",
    example:
      "선거를 앞두고 특정 후보를 조롱하는 AI 합성 이미지가 SNS에 쏟아지자, 전문가들은 이를 슬로파간다라고 지적했다.",
    caution:
      "AI로 만든 콘텐츠가 모두 슬로파간다인 것은 아닙니다. 특정 주장이나 견해로 사람들을 이끌려는 선전 목적이 있어야 합니다. 또 뻔히 가짜처럼 보인다고 해서 영향력이 없는 것도 아닙니다.",
    source: {
      name: "Oxford University Press · Word of the Year 2026: slopaganda",
      url: "https://corp.oup.com/news/slopaganda-is-the-oxford-word-of-the-year-2026/",
    },
    comic: {
      beginner: [
        { title: "SNS에 이상한 그림이?", text: "총을 든 거위 떼가 행진하는 AI 그림이 피드에 올라왔어요.", scene: "question" },
        { title: "AI가 순식간에 뚝딱", text: "AI로 이런 그림을 몇 초 만에 수백 장씩 만들 수 있어요.", scene: "robot" },
        { title: "여기저기 퍼져요", text: "엉성해도 웃기고 자극적이라 공유가 계속 늘어나요.", scene: "growth" },
        { title: "이게 슬로파간다!", text: "생각을 몰아가려는 AI 저품질 선전물이에요. 누가 왜 만들었는지 생각해 봐요.", scene: "check" },
      ],
      expert: [
        { title: "생성형 AI로 대량 제작", text: "적은 비용으로 이미지·영상·글을 실시간으로 쏟아낼 수 있습니다.", scene: "robot" },
        { title: "SNS를 타고 확산", text: "특정 집단을 겨냥해 반복해서 보여 주며 빠르게 퍼집니다.", scene: "growth" },
        { title: "사실보다 감정을 겨냥", text: "복잡한 문제를 단순한 메시지로 줄여 감정적 반응을 끌어냅니다.", scene: "question" },
        { title: "출처와 의도 확인", text: "누가 만들었는지, 어떤 주장을 밀고 있는지 원 출처로 검증합니다.", scene: "check" },
      ],
    },
  },
];
export function normalize(value: string) {
  return value.toLowerCase().replace(/[\s·\-_]/g, "");
}
export function searchTerms(query: string, category: Category = "전체") {
  const q = normalize(query.trim());
  return terms.filter(
    (t) =>
      (category === "전체" || t.category === category) &&
      (!q ||
        [t.name, t.english, ...t.aliases, t.definition].some((s) =>
          normalize(s).includes(q),
        )),
  );
}
export const weights = [0.3, 0.25, 0.2, 0.15, 0.1];
export function score(values: number[]) {
  return (
    Math.round(
      values.reduce(
        (total, value, index) => total + value * (weights[index] ?? 0),
        0,
      ) * 10,
    ) / 10
  );
}
export type Source = {
  id: string;
  name: string;
  url: string;
  method: "RSS" | "API" | "수동 참고";
  category: string;
  active: boolean;
  note: string;
};
export const initialSources: Source[] = [
  {
    id: "krdict",
    name: "국립국어원 한국어기초사전",
    url: "https://krdict.korean.go.kr/",
    method: "API",
    category: "뜻 검증",
    active: true,
    note: "인증키·이용 조건 확인 필요. 현재 연결되지 않음.",
  },
  {
    id: "bigkinds",
    name: "빅카인즈",
    url: "https://www.bigkinds.or.kr/",
    method: "수동 참고",
    category: "후보 발견",
    active: true,
    note: "뉴스 추세 참고. API 접근 및 상업적 이용 조건 확인 필요.",
  },
  {
    id: "bank",
    name: "한국은행",
    url: "https://www.bok.or.kr/",
    method: "수동 참고",
    category: "뜻 검증",
    active: true,
    note: "경제·금융 용어 참고. 현재 자동 수집하지 않음.",
  },
];
export function safeSourceUrl(value: string) {
  try {
    const url = new URL(value);
    return (
      ["https:", "http:"].includes(url.protocol) &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}
export const candidates = [
  {
    id: "sota",
    values: [90, 90, 95, 50, 85],
    reason: "AI 성능 발표를 이해하는 데 필요한 핵심 용어입니다.",
    type: "기존 웹툰 재검토",
  },
  {
    id: "api",
    values: [90, 85, 75, 50, 95],
    reason: "다양한 디지털 서비스에서 접하며, 비유로 설명하기 좋습니다.",
    type: "기존 단어 · 만화 추천",
  },
  {
    id: "opportunity-cost",
    values: [85, 85, 55, 50, 95],
    reason: "돈과 시간의 선택에 오래 활용할 수 있는 경제 개념입니다.",
    type: "기존 단어 · 만화 추천",
  },
  {
    id: "greenwashing",
    values: [80, 85, 80, 50, 85],
    reason: "친환경 광고의 주장과 실제 근거를 구분하는 데 도움이 됩니다.",
    type: "기존 단어 · 만화 추천",
  },
].sort((a, b) => score(b.values) - score(a.values));
