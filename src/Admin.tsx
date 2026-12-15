import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Clock3,
  Database,
  ExternalLink,
  Info,
  Plus,
  Settings2,
  ShieldCheck,
} from "lucide-react";
import {
  candidates,
  initialSources,
  safeSourceUrl,
  score,
  terms,
  type Source,
} from "./data";
import { useStored } from "./storage";
type Review = Record<string, { status: string; note: string; date: string }>;
const statuses = ["검토 대기", "제작 선정", "사전만 유지", "보류", "추천 제외"];
const isReview = (v: unknown): v is Review =>
  !!v &&
  typeof v === "object" &&
  !Array.isArray(v) &&
  Object.entries(v).every(
    ([key, x]) =>
      candidates.some((c) => c.id === key) &&
      !!x &&
      typeof x === "object" &&
      statuses.includes(x.status) &&
      typeof x.note === "string" &&
      typeof x.date === "string",
  );
const isSources = (v: unknown): v is Source[] =>
  Array.isArray(v) &&
  v.every(
    (x) =>
      x &&
      typeof x.id === "string" &&
      typeof x.name === "string" &&
      typeof x.url === "string" &&
      safeSourceUrl(x.url) &&
      ["RSS", "API", "수동 참고"].includes(x.method) &&
      typeof x.category === "string" &&
      typeof x.active === "boolean" &&
      typeof x.note === "string",
  );
export default function Admin({ notify }: { notify: (text: string) => void }) {
  const [tab, setTab] = useState("review");
  const [reviews, setReviews] = useStored<Review>(
    "reviews",
    {},
    isReview,
    notify,
  );
  const [sources, setSources] = useStored<Source[]>(
    "sources",
    initialSources,
    isSources,
    notify,
  );
  const [editing, setEditing] = useState<Source | null>(null);
  const [selected, setSelected] = useState("sota");
  const current = candidates.find((c) => c.id === selected)!;
  const term = terms.find((t) => t.id === selected)!;
  function saveReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setReviews({
      ...reviews,
      [selected]: {
        status: String(form.get("status")),
        note: String(form.get("note")).trim(),
        date: String(form.get("date")),
      },
    });
  }
  function saveSource(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const url = String(form.get("url")).trim();
    const name = String(form.get("name")).trim();
    if (!name || !safeSourceUrl(url)) {
      notify(
        "이름과 올바른 HTTP(S) 주소를 입력해 주세요. 인증 정보는 주소에 넣지 마세요.",
      );
      return;
    }
    if (
      sources.some(
        (s) =>
          s.id !== editing?.id &&
          s.url.replace(/\/$/, "") === url.replace(/\/$/, ""),
      )
    ) {
      notify("이미 등록된 출처 주소입니다.");
      return;
    }
    const next: Source = {
      id: editing?.id || crypto.randomUUID(),
      name,
      url,
      method: String(form.get("method")) as Source["method"],
      category: String(form.get("category")),
      active: editing?.active ?? true,
      note: String(form.get("note")),
    };
    if (
      setSources(
        editing?.id
          ? sources.map((s) => (s.id === editing.id ? next : s))
          : [...sources, next],
      )
    )
      setEditing(null);
  }
  return (
    <div className="page admin-page">
      <div className="eyebrow">
        <ShieldCheck size={16} /> EDITOR’S DESK
      </div>
      <h1>사전을 만드는 책상</h1>
      <p className="page-intro">
        발견한 단어를 살펴보고, 다음 이야기를 골라 주세요.
      </p>
      <div className="notice">
        <Info size={20} />
        <div>
          <strong>공개 관리자 데모 · 이 브라우저에만 저장됩니다</strong>
          <p>
            점수와 후보는 샘플입니다. 실제 수집·로그인·발행·09시 알림은 연결되지
            않았습니다. 비밀키나 개인정보를 입력하지 마세요.
          </p>
        </div>
      </div>
      <div className="admin-tabs">
        <button
          className={tab === "review" ? "active" : ""}
          onClick={() => setTab("review")}
        >
          <Check size={17} /> 단어 검토
        </button>
        <button
          className={tab === "sources" ? "active" : ""}
          onClick={() => setTab("sources")}
        >
          <Database size={17} /> 수집 출처 <span>{sources.length}</span>
        </button>
      </div>
      {tab === "review" ? (
        <>
          <div className="admin-stats">
            <div>
              <Clock3 />
              <span>
                목록 준비 목표
                <strong>
                  매일 08:50 <small>KST · 예정</small>
                </strong>
              </span>
            </div>
            <div>
              <Database />
              <span>
                샘플 추천 후보
                <strong>
                  {candidates.length} <small>개</small>
                </strong>
              </span>
            </div>
            <div>
              <Check />
              <span>
                내가 선정한 단어
                <strong>
                  {
                    Object.values(reviews).filter(
                      (r) => r.status === "제작 선정",
                    ).length
                  }{" "}
                  <small>개 · 로컬</small>
                </strong>
              </span>
            </div>
          </div>
          <div className="review-layout">
            <div className="candidate-list">
              <h2>
                검토할 단어 <span>추천 점수순</span>
              </h2>
              {candidates.map((c) => {
                const t = terms.find((t) => t.id === c.id)!;
                return (
                  <button
                    key={c.id}
                    className={`candidate ${selected === c.id ? "active" : ""}`}
                    onClick={() => setSelected(c.id)}
                  >
                    <div>
                      <small>{c.type}</small>
                      <strong>{t.name}</strong>
                      <span>{reviews[c.id]?.status || "검토 대기"}</span>
                    </div>
                    <b>{score(c.values)}</b>
                  </button>
                );
              })}
            </div>
            <section className="review-detail" aria-label="단어 검토 상세">
              <div className="row-between">
                <span className="tag">{term.category}</span>
                <a href={`#/word/${term.id}`} className="text-link">
                  사전 보기 <ArrowUpRight size={15} />
                </a>
              </div>
              <h2>{term.name}</h2>
              <p>{term.definition}</p>
              <div className="review-reason">
                <strong>추천 이유 · 예시</strong>
                <p>{current.reason}</p>
              </div>
              <h3>추천 점수의 구성</h3>
              <div className="score-list">
                {[
                  "실생활 · 30%",
                  "이해 난도 · 25%",
                  "최근 증가 · 20%",
                  "사용자 수요 · 15%",
                  "지속성 · 10%",
                ].map((label, i) => (
                  <div key={label}>
                    <span>{label}</span>
                    <div>
                      <i style={{ width: `${current.values[i]}%` }} />
                    </div>
                    <b>{current.values[i]}</b>
                  </div>
                ))}
              </div>
              <p className="fineprint">
                샘플 평가입니다. 사용자 수요는 데이터 부족으로 50점을
                적용했습니다. 실측 추세가 아닙니다.
              </p>
              <a
                href={term.source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="source-link"
              >
                참고: {term.source.name} <ExternalLink size={14} />
              </a>
              <form
                key={selected + JSON.stringify(reviews[selected])}
                onSubmit={saveReview}
                className="review-form"
              >
                <label>
                  검토 결정
                  <select
                    name="status"
                    defaultValue={reviews[selected]?.status || "검토 대기"}
                  >
                    {statuses.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
                <label>
                  검토 메모
                  <textarea
                    name="note"
                    maxLength={1000}
                    defaultValue={reviews[selected]?.note || ""}
                    placeholder="추천 제외 사유, 설명 방향 등을 기록해 주세요."
                  />
                </label>
                <label>
                  다시 검토할 날짜 <span className="muted">(선택)</span>
                  <input
                    type="date"
                    name="date"
                    defaultValue={reviews[selected]?.date || ""}
                  />
                </label>
                <button className="button primary" type="submit">
                  <Check size={17} /> 검토 내용 저장
                </button>
                {reviews[selected] && (
                  <p className="saved-label">
                    <Check size={14} /> 저장된 상태: {reviews[selected].status}{" "}
                    · 기기 내 저장
                  </p>
                )}
              </form>
            </section>
          </div>
        </>
      ) : (
        <>
          <div className="section-heading">
            <div>
              <h2>수집 출처 관리</h2>
              <p>발견하는 곳과 뜻을 확인하는 곳을 함께 정리하세요.</p>
            </div>
            <button
              className="button primary"
              onClick={() =>
                setEditing({
                  id: "",
                  name: "",
                  url: "",
                  method: "RSS",
                  category: "후보 발견",
                  active: true,
                  note: "",
                })
              }
            >
              <Plus size={16} /> 출처 추가
            </button>
          </div>
          {editing && (
            <form
              className="source-form"
              onSubmit={saveSource}
              key={editing.id}
            >
              <h3>{editing.id ? "출처 수정" : "새 출처 추가"}</h3>
              <div className="form-grid">
                <label>
                  출처 이름
                  <input
                    name="name"
                    defaultValue={editing.name}
                    required
                    maxLength={100}
                    placeholder="예: 공식 기술 블로그"
                  />
                </label>
                <label>
                  사이트 주소
                  <input
                    name="url"
                    type="url"
                    defaultValue={editing.url}
                    required
                    maxLength={500}
                    placeholder="https://example.com/feed"
                  />
                </label>
                <label>
                  수집 방식
                  <select name="method" defaultValue={editing.method}>
                    <option>RSS</option>
                    <option>API</option>
                    <option>수동 참고</option>
                  </select>
                </label>
                <label>
                  출처 역할
                  <select name="category" defaultValue={editing.category}>
                    <option>후보 발견</option>
                    <option>뜻 검증</option>
                    <option>발견·검증</option>
                  </select>
                </label>
              </div>
              <label>
                이용 조건·운영 메모
                <textarea
                  name="note"
                  defaultValue={editing.note}
                  maxLength={1000}
                  placeholder="라이선스, 출처 표기 의무, 연결에 필요한 작업"
                />
              </label>
              <div className="actions">
                <button className="button primary" type="submit">
                  출처 저장
                </button>
                <button
                  className="button secondary"
                  type="button"
                  onClick={() => setEditing(null)}
                >
                  취소
                </button>
              </div>
              <p className="fineprint">
                주소를 등록해도 자동 수집은 시작되지 않습니다. 커넥터와 이용
                조건 검토가 필요합니다.
              </p>
            </form>
          )}
          <div className="source-list">
            {sources.map((s) => (
              <article key={s.id}>
                <div className="source-symbol">
                  <Database size={22} />
                </div>
                <div className="source-content">
                  <h3>{s.name}</h3>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.url} <ExternalLink size={12} />
                  </a>
                  <p>{s.note || "연결 전 이용 조건을 검토해 주세요."}</p>
                  <div className="tags">
                    <span className="tag">{s.method}</span>
                    <span className="tag">{s.category}</span>
                    <span className="tag neutral">미연결</span>
                  </div>
                </div>
                <div className="source-actions">
                  <button
                    className="button secondary small"
                    onClick={() => setEditing(s)}
                  >
                    <Settings2 size={14} /> 수정
                  </button>
                  <button
                    className={`toggle ${s.active ? "on" : ""}`}
                    role="switch"
                    aria-checked={s.active}
                    aria-label={`${s.name} 활성 설정`}
                    onClick={() =>
                      setSources(
                        sources.map((x) =>
                          x.id === s.id ? { ...x, active: !x.active } : x,
                        ),
                      )
                    }
                  >
                    <span />
                  </button>
                  <small>{s.active ? "활성 설정" : "중지 설정"}</small>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
