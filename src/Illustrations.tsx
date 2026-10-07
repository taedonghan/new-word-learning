import type { Panel } from "./data";

function Person({
  x = 100,
  y = 100,
  color = "#eabc76",
  happy = true,
}: {
  x?: number;
  y?: number;
  color?: string;
  happy?: boolean;
}) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      stroke="#294d40"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M-30 70Q-32 23 0 26Q32 23 32 70" fill={color} />
      <circle cy="5" r="24" fill="#fff4df" />
      <path d="M-24 4Q-29-27-5-26Q24-30 25 2L12-5 5-17-7-4Z" fill="#294d40" />
      <path d="M-8 5v3M9 5v3" />
      <path d={happy ? "M-5 15q5 5 11-1" : "M-4 17q5-5 10 0"} fill="none" />
      <path d="M-18 46l-18 16M20 46l19-19" fill="none" />
    </g>
  );
}
function Robot({
  x = 160,
  y = 105,
  color = "#b3d7ee",
}: {
  x?: number;
  y?: number;
  color?: string;
}) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      stroke="#294d40"
      strokeWidth="2.7"
      strokeLinecap="round"
    >
      <path d="M0-33v-12" />
      <circle cy="-48" r="5" fill="#edbb72" />
      <rect x="-31" y="-30" width="62" height="48" rx="15" fill={color} />
      <rect x="-22" y="-18" width="44" height="24" rx="8" fill="#fffef8" />
      <path d="M-10-10v6M10-10v6M-6 1h12" />
      <path d="M-25 26h50v40h-50z" fill={color} />
      <circle cy="44" r="6" fill="#fffef8" />
      <path d="M-34 32l-11 20M34 32l11-15M-14 68v12M14 68v12" />
    </g>
  );
}
export function HeroArt() {
  return (
    <svg
      className="hero-art"
      viewBox="0 0 510 345"
      role="img"
      aria-label="책을 펼쳐 새로운 단어를 발견하는 초록색 사전 캐릭터와 지식 카드"
    >
      <ellipse cx="262" cy="306" rx="184" ry="14" fill="#c6ddcb" opacity=".5" />
      <g transform="translate(42 65) rotate(-12)">
        <rect
          width="112"
          height="92"
          rx="13"
          fill="#fffef7"
          stroke="#345b47"
          strokeWidth="2"
        />
        <text
          x="56"
          y="44"
          textAnchor="middle"
          fill="#345b47"
          fontSize="27"
          fontWeight="750"
        >
          SOTA
        </text>
        <path
          d="M23 61h64M23 72h40"
          stroke="#c5d9c9"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>
      <g transform="translate(379 103) rotate(12)">
        <rect
          width="92"
          height="87"
          rx="13"
          fill="#f1d9a9"
          stroke="#345b47"
          strokeWidth="2"
        />
        <text
          x="46"
          y="58"
          textAnchor="middle"
          fill="#345b47"
          fontSize="40"
          fontWeight="650"
        >
          Aa
        </text>
      </g>
      <path
        d="M189 113Q192 63 251 70Q322 59 344 123L363 252Q363 291 313 293H211Q159 292 168 245Z"
        fill="#b8d77d"
        stroke="#345b47"
        strokeWidth="3"
      />
      <path
        d="M198 284l-12 17h35M316 285l14 16h-35"
        fill="#345b47"
        stroke="#345b47"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <ellipse cx="237" cy="150" rx="4" ry="7" fill="#345b47" />
      <ellipse cx="286" cy="150" rx="4" ry="7" fill="#345b47" />
      <path
        d="M250 164q12 12 23-1"
        stroke="#345b47"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx="220" cy="165" rx="9" ry="5" fill="#e4b88b" />
      <ellipse cx="305" cy="165" rx="9" ry="5" fill="#e4b88b" />
      <path
        d="M166 209Q212 188 261 220Q308 188 365 209l-11 82q-50-16-93 8-44-24-91-8z"
        fill="#fffdf4"
        stroke="#345b47"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M261 222v77M188 227q31-5 52 9M187 244q31-5 52 9M285 235q31-12 52-9M285 253q31-12 49-8"
        stroke="#b6c9ae"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M172 209q-27-3-24 15t25 10M354 211q27-6 28 12t-24 14"
        fill="#b8d77d"
        stroke="#345b47"
        strokeWidth="3"
      />
      <g stroke="#77916a" strokeWidth="2" strokeLinecap="round">
        <path d="M365 39v18M356 48h18M95 208v14M88 215h14M433 252v18M424 261h18" />
        <path d="M185 42l8 11M330 38l-5 13" />
      </g>
      <g transform="translate(302 17) rotate(8)">
        <rect width="99" height="35" rx="17" fill="#fffef7" />
        <text x="50" y="23" fontSize="13" fill="#44604e" textAnchor="middle">
          아하, 그렇구나!
        </text>
      </g>
      <circle cx="114" cy="284" r="9" fill="#e8c88d" />
      <circle cx="417" cy="71" r="5" fill="#8aa76b" />
    </svg>
  );
}
export function Scene({
  scene,
  index = 0,
}: {
  scene: Panel["scene"];
  index?: number;
}) {
  return (
    <svg
      viewBox="0 0 320 190"
      role="img"
      aria-label={
        {
          compare: "같은 조건에서 세 프로그램 비교",
          award: "최고 수준을 나타내는 트로피",
          question: "궁금한 것을 질문하는 사람",
          growth: "시간에 따른 변화를 나타내는 그래프",
          robot: "답을 제시하는 AI 로봇",
          check: "자료를 확인하는 체크리스트",
          shop: "가격표가 있는 가게",
          coins: "돈과 구매력을 비교",
          earth: "지구와 배출량",
          tree: "이산화탄소를 흡수하는 나무",
        }[scene]
      }
    >
      <ellipse cx="160" cy="177" rx="118" ry="9" fill="#345b4710" />
      {scene === "compare" && (
        <>
          <Robot x={72} y={83} color="#d6d2ef" />
          <Robot x={160} y={76} color="#b7dcae" />
          <Robot x={248} y={83} color="#ecd4a4" />
          <path d="M34 168h252" stroke="#345b47" strokeWidth="2" />
        </>
      )}
      {scene === "award" && (
        <>
          <Person x={70} y={91} color="#d5cee9" />
          <g stroke="#345b47" strokeWidth="3" strokeLinejoin="round">
            <path d="M130 47h85l-8 42q-9 36-33 36-30-1-37-36z" fill="#ecc575" />
            <path
              d="M131 58h-21q-7 45 35 43M216 58h20q7 45-34 43M174 127v25M151 155h46v13h-46z"
              fill="#ecc575"
            />
            <path
              d="m173 65 6 14 16 1-13 11 4 15-13-8-13 8 4-15-13-11 16-1z"
              fill="#fff4cd"
            />
          </g>
          <path
            d="M241 34v20M231 44h20M117 20l9 13"
            stroke="#839c65"
            strokeWidth="3"
          />
        </>
      )}
      {scene === "question" && (
        <>
          <Person x={126} y={96} />
          <g stroke="#345b47" strokeWidth="2.5">
            <path
              d="M175 23h85q15 0 15 15v45q0 15-15 15h-43l-23 18V98h-19q-15 0-15-15V38q0-15 15-15z"
              fill="#fffdf6"
            />
          </g>
          <text
            x="218"
            y="76"
            fontSize="45"
            fill="#345b47"
            fontWeight="700"
            textAnchor="middle"
          >
            ?
          </text>
        </>
      )}
      {scene === "robot" && (
        <>
          <Robot x={153} y={74} />
          <g fill="#fffdf6" stroke="#345b47" strokeWidth="2">
            <rect x="213" y="23" width="78" height="53" rx="12" />
            <path d="m223 76-6 12 21-12" />
          </g>
          <path
            d="M226 42h49M226 54h29"
            stroke="#a2b88c"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="m50 67 7-9 7 9M57 60v29"
            stroke="#345b47"
            strokeWidth="3"
            fill="none"
          />
        </>
      )}
      {scene === "check" && (
        <>
          <g transform="rotate(-5 167 94)" stroke="#345b47" strokeWidth="2.5">
            <rect
              x="100"
              y="27"
              width="130"
              height="140"
              rx="10"
              fill="#fffdf6"
            />
            <rect x="135" y="20" width="62" height="17" rx="7" fill="#b3c9ad" />
            {[59, 93, 127].map((y) => (
              <g key={y}>
                <rect
                  x="116"
                  y={y}
                  width="17"
                  height="17"
                  rx="4"
                  fill="#dfedd5"
                />
                <path d={`m119 ${y + 7} 5 5 10-11`} fill="none" />
                <path
                  d={`M148 ${y + 5}h60M148 ${y + 14}h39`}
                  stroke="#becbb9"
                />
              </g>
            ))}
          </g>
          <circle
            cx="240"
            cy="129"
            r="27"
            fill="#b7d998"
            stroke="#345b47"
            strokeWidth="2"
          />
          <path
            d="m226 129 10 10 18-21"
            stroke="#345b47"
            strokeWidth="3"
            fill="none"
          />
        </>
      )}
      {scene === "growth" && (
        <>
          <g stroke="#345b47" strokeWidth="2.5" strokeLinejoin="round">
            <path d="M66 30v136h201" fill="none" />
            <rect x="87" y="115" width="35" height="51" rx="4" fill="#d5cce9" />
            <rect x="144" y="88" width="35" height="78" rx="4" fill="#eac578" />
            <rect
              x="201"
              y="52"
              width="35"
              height="114"
              rx="4"
              fill="#b7d898"
            />
            <path d="m86 88 62-28 69-34m-20 0h21v21" fill="none" />
          </g>
          <circle cx="267" cy="50" r="13" fill="#fffdf6" />
        </>
      )}
      {scene === "coins" && (
        <>
          <g stroke="#345b47" strokeWidth="2.5">
            <rect
              x="47"
              y="79"
              width="119"
              height="73"
              rx="7"
              fill="#bad8b7"
              transform="rotate(-8 107 112)"
            />
            <circle cx="107" cy="114" r="20" fill="#e9f3db" />
            {[145, 132, 119].map((y) => (
              <g key={y}>
                <rect
                  x="192"
                  y={y}
                  width="63"
                  height="13"
                  rx="6"
                  fill="#ecc676"
                />
                <ellipse cx="223" cy={y} rx="31" ry="7" fill="#f8deb0" />
              </g>
            ))}
          </g>
          <text
            x="107"
            y="122"
            textAnchor="middle"
            fontSize="23"
            fill="#345b47"
          >
            ₩
          </text>
          <path
            d="M225 39v32m-11-11 11 11 11-11"
            stroke="#345b47"
            strokeWidth="3"
            fill="none"
          />
        </>
      )}
      {scene === "shop" && (
        <>
          <g stroke="#345b47" strokeWidth="2.5" strokeLinejoin="round">
            <path d="M70 72h182v92H70z" fill="#fff7e6" />
            <path d="m71 37-14 35h208l-15-35z" fill="#efc9a4" />
            <path d="M97 39l-6 32M131 39l-2 32M165 39l2 32M201 39l6 32M234 39l9 32" />
            <rect x="88" y="95" width="58" height="45" rx="4" fill="#d7e9c8" />
            <path d="M173 164V93h54v71" fill="#d8e5e9" />
            <path d="M204 125h8" />
          </g>
          <circle
            cx="255"
            cy="110"
            r="23"
            fill="#f3dda9"
            stroke="#345b47"
            strokeWidth="2"
          />
          <text
            x="255"
            y="118"
            fontSize="24"
            textAnchor="middle"
            fill="#345b47"
          >
            ₩
          </text>
        </>
      )}
      {scene === "earth" && (
        <>
          <circle
            cx="161"
            cy="98"
            r="67"
            fill="#c6e0eb"
            stroke="#345b47"
            strokeWidth="2.5"
          />
          <path
            d="m135 37-16 29 17 24 20-5 12 18-14 15 13 40 24-10 3-29 24-22-14-25-24 6-5-28z"
            fill="#adcf92"
            stroke="#345b47"
            strokeWidth="2"
          />
          <path
            d="M116 173q-49-15-53-57m-6 9 6-11 10 8M225 29q37 17 37 59m8-11-8 13-11-9"
            stroke="#345b47"
            strokeWidth="2.5"
            fill="none"
          />
        </>
      )}
      {scene === "tree" && (
        <>
          <g stroke="#345b47" strokeWidth="2.5" strokeLinejoin="round">
            <path d="M149 114h21v53h-21z" fill="#d4b28f" />
            <path
              d="M115 129q-31-10-15-38-17-31 17-40 12-38 42-24 33-14 44 21 38 5 22 39 17 38-19 44z"
              fill="#b8d59c"
            />
            <path d="M160 123V69m0 29-22-19m22 36 24-26" fill="none" />
          </g>
          <path
            d="M57 62q-12 24 9 35M247 138q17-17 13-38"
            stroke="#779966"
            strokeWidth="2.5"
            fill="none"
          />
          <circle cx="64" cy="128" r="8" fill="#e9c877" />
        </>
      )}
      <text
        x="302"
        y="178"
        fill="#486749"
        opacity=".45"
        fontSize="10"
        textAnchor="end"
      >
        SD / {String(index + 1).padStart(2, "0")}
      </text>
    </svg>
  );
}
