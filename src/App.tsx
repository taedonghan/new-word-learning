import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Bell,
  BookOpen,
  Bookmark,
  Check,
  ChevronRight,
  CircleHelp,
  Code2,
  Coffee,
  Coins,
  Compass,
  ExternalLink,
  Grid2X2,
  Home,
  Info,
  Leaf,
  Lightbulb,
  Menu,
  MessageCircle,
  Network,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sprout,
  TrendingUp,
  X,
} from "lucide-react";
import {
  categories,
  normalize,
  searchTerms,
  terms,
  type Category,
  type Level,
  type Term,
} from "./data";
import { HeroArt, Scene } from "./Illustrations";
import { isStrings, useStored } from "./storage";
import Admin from "./Admin";

const termIcons = {
  award: Award,
  sparkles: Sparkles,
  chart: TrendingUp,
  leaf: Leaf,
  network: Network,
  coins: Coins,
  code: Code2,
};
function TermIcon({ name, size = 25 }: { name: string; size?: number }) {
  const Icon = termIcons[name as keyof typeof termIcons] || BookOpen;
  return <Icon size={size} strokeWidth={1.65} />;
}
function LevelSwitch({
  level,
  onChange,
}: {
  level: Level;
  onChange: (v: Level) => void;
}) {
  return (
    <div className="level-switch" aria-label="설명 난이도">
      <button
        onClick={() => onChange("beginner")}
        aria-pressed={level === "beginner"}
        className={level === "beginner" ? "active" : ""}
      >
        <Sprout size={15} /> 초보자
      </button>
      <button
        onClick={() => onChange("expert")}
        aria-pressed={level === "expert"}
        className={level === "expert" ? "active" : ""}
      >
        <Sparkles size={14} /> 숙련자
      </button>
    </div>
  );
}
function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const previousFocus = useRef(
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null,
  );
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = old;
      requestAnimationFrame(() => {
        if (!dialog?.isConnected) previousFocus.current?.focus();
      });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-labelledby="modal-title"
    >
      <div className="modal-content">
        <div className="row-between">
          <h2 id="modal-title">{title}</h2>
          <button className="icon-button" aria-label="닫기" onClick={onClose}>
            <X size={21} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
function TermCard({
  term,
  saved,
  onSave,
}: {
  term: Term;
  saved: boolean;
  onSave: () => void;
}) {
  return (
    <article className="term-card">
      <div className="card-top">
        <span className={`term-symbol ${term.color}`}>
          <TermIcon name={term.icon} />
        </span>
        <button
          className={`icon-button bookmark ${saved ? "saved" : ""}`}
          aria-label={`${term.name} ${saved ? "저장 해제" : "저장"}`}
          aria-pressed={saved}
          onClick={onSave}
        >
          <Bookmark size={18} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <a href={`#/word/${term.id}`} className="card-body">
        <span className="card-category">{term.category}</span>
        <h3>{term.name}</h3>
        <span className="english">{term.english}</span>
        <p>{term.definition}</p>
        <div className="card-footer">
          <span>
            {term.comic ? (
              <>
                <Grid2X2 size={13} /> 4컷 만화
              </>
            ) : (
              <>
                <BookOpen size={13} /> 뜻풀이
              </>
            )}
          </span>
          <ArrowUpRight size={18} />
        </div>
      </a>
    </article>
  );
}
export default function App() {
  const [hash, setHash] = useState(location.hash || "#/");
  const [toast, setToast] = useState("");
  const [level, setLevel] = useStored<Level>(
    "level",
    "beginner",
    (v): v is Level => v === "beginner" || v === "expert",
    setToast,
  );
  const [saved, setSaved] = useStored<string[]>(
    "saved",
    [],
    isStrings,
    setToast,
  );
  const [requests, setRequests] = useStored<string[]>(
    "requests",
    [],
    isStrings,
    setToast,
  );
  const [modal, setModal] = useState<"request" | "notifications" | null>(null);
  const [requestText, setRequestText] = useState("");
  const [menu, setMenu] = useState(false);
  const [homeSearch, setHomeSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [expandedPanel, setExpandedPanel] = useState<number | null>(null);
  const [path, query = ""] = hash.slice(1).split("?");
  const params = new URLSearchParams(query);
  const q = params.get("q") || "";
  const category = categories.includes(params.get("category") as Category)
    ? (params.get("category") as Category)
    : "전체";
  const isHome = path === "/" || path === "";
  const word = path.startsWith("/word/")
    ? terms.find((t) => t.id === path.slice(6))
    : undefined;
  useEffect(() => {
    const update = () => {
      setHash(location.hash || "#/");
      setMenu(false);
      setExpandedPanel(null);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  useEffect(() => {
    setSearchInput(q);
  }, [q]);
  useEffect(() => {
    document.title = `${word ? word.name : isHome ? "낯선 단어, 이제 내 언어로" : path === "/saved" ? "내 단어장" : path === "/admin" ? "관리자 데모" : path === "/roadmap" ? "개발 로드맵" : "단어 사전"} · Stranger Dictionary`;
  }, [word, path, isHome]);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 5000);
    return () => clearTimeout(timer);
  }, [toast]);
  const navigate = (value: string) => {
    location.hash = value;
  };
  function search(value: string, cat: Category = "전체") {
    const p = new URLSearchParams();
    if (value.trim()) p.set("q", value.trim());
    if (cat !== "전체") p.set("category", cat);
    navigate(`/dictionary${p.size ? "?" + p.toString() : ""}`);
  }
  function toggleSave(id: string) {
    setSaved(
      saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id],
    );
  }
  function requestWord(event: FormEvent) {
    event.preventDefault();
    const value = requestText.trim();
    if (!value) return;
    if (requests.some((x) => normalize(x) === normalize(value))) {
      setToast("이 브라우저에 이미 저장한 요청이에요.");
      return;
    }
    if (setRequests([...requests, value])) setRequestText("");
  }
  const cards = (list: Term[]) => (
    <div className="term-grid">
      {list.map((term) => (
        <TermCard
          key={term.id}
          term={term}
          saved={saved.includes(term.id)}
          onSave={() => toggleSave(term.id)}
        />
      ))}
    </div>
  );
  const navItems = [
    { name: "홈", href: "#/", active: isHome, Icon: Home },
    {
      name: "단어 사전",
      href: "#/dictionary",
      active: path === "/dictionary" || !!word,
      Icon: BookOpen,
    },
    {
      name: "내 단어장",
      href: "#/saved",
      active: path === "/saved",
      Icon: Bookmark,
    },
  ];
  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
          document.getElementById("main")?.scrollIntoView();
        }}
      >
        본문으로 건너뛰기
      </a>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#/" aria-label="Stranger Dictionary 홈">
            <span className="brand-mark">
              <BookOpen size={25} strokeWidth={1.9} />
            </span>
            <span>
              stranger
              <span className="brand-second">
                dictionary<span className="brand-dot">.</span>
              </span>
            </span>
          </a>
          <nav className="desktop-nav" aria-label="주 메뉴">
            {navItems.map((n) => (
              <a
                className={n.active ? "active" : ""}
                href={n.href}
                key={n.href}
              >
                {n.name}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <LevelSwitch level={level} onChange={setLevel} />
            <span className="header-divider" />
            <button
              className="icon-button"
              aria-label="알림 안내"
              onClick={() => setModal("notifications")}
            >
              <Bell size={20} />
            </button>
            <button
              className="mobile-menu icon-button"
              aria-label="메뉴 열기"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
        {menu && (
          <nav className="mobile-dropdown" aria-label="추가 메뉴">
            <a href="#/roadmap">개발 로드맵</a>
            <a href="#/admin">관리자 데모</a>
            <button
              onClick={() => {
                setMenu(false);
                setModal("request");
              }}
            >
              단어 요청하기
            </button>
          </nav>
        )}
      </header>
      <main id="main" tabIndex={-1}>
        {isHome ? (
          <>
            <section className="hero">
              <div className="hero-copy">
                <span className="eyebrow">
                  <span className="tiny-dot" /> SMALL WORDS, BIG DISCOVERIES
                </span>
                <h1>
                  낯선 단어,
                  <br />
                  이제 <span className="highlight">내 언어로.</span>
                </h1>
                <p>
                  뜻만 읽고 지나쳤던 단어들.
                  <br />한 편의 만화로, 제대로 이해하는 즐거움.
                </p>
                <form
                  className="hero-search"
                  onSubmit={(e) => {
                    e.preventDefault();
                    search(homeSearch);
                  }}
                  role="search"
                >
                  <Search size={20} />
                  <input
                    aria-label="궁금한 단어 검색"
                    placeholder="어떤 단어가 궁금하세요?"
                    value={homeSearch}
                    onChange={(e) => setHomeSearch(e.target.value)}
                    maxLength={100}
                  />
                  <button aria-label="검색하기" type="submit">
                    <ArrowRight size={21} />
                  </button>
                </form>
                <div className="suggested">
                  <span>이런 단어는 어때요?</span>
                  {["SOTA", "할루시네이션", "인플레이션"].map((x) => (
                    <button key={x} onClick={() => search(x)}>
                      {x}
                      <ArrowUpRight size={11} />
                    </button>
                  ))}
                </div>
              </div>
              <div className="hero-picture">
                <HeroArt />
                <div className="hero-caption">
                  <span>한 단어, 네 컷의 발견</span>
                  <i />
                  <span>STRANGER DICTIONARY</span>
                </div>
              </div>
            </section>
            <div className="home-content">
              <section className="today-section">
                <div className="section-heading">
                  <div>
                    <div className="eyebrow">
                      <Sparkles size={15} /> A LITTLE WISDOM, EVERY DAY
                    </div>
                    <h2>오늘, 이 단어 어때요?</h2>
                  </div>
                  <span className="section-aside">
                    에디터의 첫 번째 픽{" "}
                    <span className="tag neutral">샘플</span>
                  </span>
                </div>
                <article className="featured">
                  <div className="featured-info">
                    <div className="tags">
                      <span className="tag">AI·디지털</span>
                      <span className="outline-tag">4컷 만화</span>
                    </div>
                    <h3>
                      SOTA<span>소타</span>
                    </h3>
                    <div className="featured-english">State-of-the-Art</div>
                    <p>
                      “지금, 이 분야에서 가장 앞선 수준”
                      <br />
                      <span>최고의 기술에도 유효기간이 있을까요?</span>
                    </p>
                    <a className="button primary" href="#/word/sota">
                      만화로 이해하기 <ArrowRight size={17} />
                    </a>
                    <span className="reading-note">
                      <BookOpen size={13} />{" "}
                      {level === "beginner" ? "초보자" : "숙련자"} 버전 · 4컷
                    </span>
                  </div>
                  <a
                    href="#/word/sota"
                    className="featured-preview"
                    aria-label="SOTA 4컷 만화 읽기"
                  >
                    <div className="mini-comic">
                      <div>
                        <span className="panel-number">01</span>
                        <span className="mini-speech">
                          어떤 기술이 가장 뛰어날까?
                        </span>
                        <Scene scene="compare" />
                      </div>
                      <div>
                        <span className="panel-number">02</span>
                        <span className="mini-speech">
                          지금 가장 앞선 수준, SOTA!
                        </span>
                        <Scene scene="award" index={1} />
                      </div>
                    </div>
                    <div className="preview-caption">
                      <span>어렵게 느껴졌던 개념이, 한눈에.</span>
                      <span>
                        이야기 이어 보기 <ArrowRight size={14} />
                      </span>
                    </div>
                  </a>
                </article>
              </section>
              <section className="explore-section">
                <div className="section-heading">
                  <div>
                    <h2>작은 호기심에서 시작해요</h2>
                    <p>요즘 만나는 단어를, 나에게 맞는 깊이로.</p>
                  </div>
                  <a className="text-link" href="#/dictionary">
                    사전 전체 보기 <ArrowRight size={16} />
                  </a>
                </div>
                <div className="category-chips">
                  {categories.map((c, i) => {
                    const Icon = [Grid2X2, Code2, Coffee, Leaf][i];
                    return (
                      <button
                        className={category === c ? "active" : ""}
                        onClick={() => search("", c)}
                        key={c}
                      >
                        <Icon size={16} />
                        {c}
                      </button>
                    );
                  })}
                  <span className="collection-caption">
                    천천히 채워가는 첫 단어 모음
                  </span>
                </div>
                {cards(terms.slice(1, 7))}
              </section>
              <section className="how-it-works">
                <div className="how-title">
                  <span className="eyebrow">MAKE IT YOURS</span>
                  <h2>
                    아는 단어가 아니라,
                    <br />
                    이해한 단어가 되도록.
                  </h2>
                  <a href="#/roadmap" className="text-link">
                    우리의 다음 이야기 <ArrowUpRight size={16} />
                  </a>
                </div>
                <div className="how-step">
                  <span className="step-icon">
                    <Search size={24} />
                  </span>
                  <small>01. 발견하고</small>
                  <h3>궁금한 단어를 찾아요</h3>
                  <p>
                    뉴스에서, 대화에서 만난
                    <br />
                    낯선 단어를 검색해 보세요.
                  </p>
                </div>
                <div className="how-step">
                  <span className="step-icon peach">
                    <Grid2X2 size={24} />
                  </span>
                  <small>02. 이해하고</small>
                  <h3>짧은 만화로 연결해요</h3>
                  <p>
                    초보자부터 숙련자까지,
                    <br />
                    내게 맞는 설명으로 읽어요.
                  </p>
                </div>
                <div className="how-step">
                  <span className="step-icon lilac">
                    <Bookmark size={24} />
                  </span>
                  <small>03. 내 것으로</small>
                  <h3>단어장에 담아 두세요</h3>
                  <p>
                    다시 만나고 싶은 단어를
                    <br />내 단어장에 차곡차곡.
                  </p>
                </div>
              </section>
              <section className="request-banner">
                <div className="request-illustration">
                  <MessageCircle size={32} />
                  <span>?</span>
                </div>
                <div>
                  <h3>아직 만나지 못한 단어가 있나요?</h3>
                  <p>당신의 궁금증이 사전의 다음 페이지가 됩니다.</p>
                </div>
                <button
                  className="button secondary"
                  onClick={() => setModal("request")}
                >
                  단어 요청하기 <PlusIcon />
                </button>
              </section>
            </div>
          </>
        ) : path === "/dictionary" ? (
          <div className="page">
            <div className="eyebrow">
              <Compass size={16} /> EXPLORE THE DICTIONARY
            </div>
            <h1>작은 호기심, 새로운 발견.</h1>
            <p className="page-intro">
              낯선 단어를 하나씩, 나의 언어로 만들어 보세요.
            </p>
            <form
              className="dictionary-search"
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                search(searchInput, category);
              }}
            >
              <Search size={21} />
              <input
                aria-label="사전 검색"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="단어, 영문, 뜻으로 찾아보세요"
                maxLength={100}
              />
              {searchInput && (
                <button
                  type="button"
                  className="icon-button"
                  aria-label="검색 초기화"
                  onClick={() => {
                    setSearchInput("");
                    search("", category);
                  }}
                >
                  <X size={18} />
                </button>
              )}
              <button className="button primary" type="submit">
                검색
              </button>
            </form>
            <div className="category-chips">
              {categories.map((c) => (
                <button
                  className={category === c ? "active" : ""}
                  key={c}
                  onClick={() => search(q, c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="results-heading">
              <span>
                {q ? (
                  <>
                    <b>‘{q}’</b> 검색 결과
                  </>
                ) : (
                  "전체 단어"
                )}{" "}
                <b>{searchTerms(q, category).length}</b>
              </span>
              <span>
                뜻풀이 {terms.length}개 · 만화{" "}
                {terms.filter((t) => t.comic).length}개 · 파일럿
              </span>
            </div>
            {searchTerms(q, category).length ? (
              cards(searchTerms(q, category))
            ) : (
              <div className="empty-state">
                <Search size={35} />
                <h2>아직 사전에 없는 단어예요</h2>
                <p>다른 표기로 검색하거나, 다음 단어로 요청해 주세요.</p>
                <button
                  className="button primary"
                  onClick={() => {
                    setRequestText(q);
                    setModal("request");
                  }}
                >
                  이 단어 요청하기
                </button>
              </div>
            )}
          </div>
        ) : path === "/saved" ? (
          <div className="page">
            <div className="eyebrow">
              <Bookmark size={16} /> YOUR LITTLE COLLECTION
            </div>
            <h1>나만의 단어장</h1>
            <p className="page-intro">
              다시 만나고 싶은 단어들을 차곡차곡 모아 두세요.
            </p>
            <div className="notice subtle">
              <Info size={18} />
              <p>
                이 기기의 브라우저에 저장됩니다. 다른 기기와 동기화되지 않으며,
                브라우저 데이터를 지우면 사라집니다.
              </p>
            </div>
            <div className="results-heading">
              <span>
                저장한 단어{" "}
                <b>{terms.filter((t) => saved.includes(t.id)).length}</b>
              </span>
            </div>
            {saved.some((id) => terms.some((t) => t.id === id)) ? (
              cards(terms.filter((t) => saved.includes(t.id)))
            ) : (
              <div className="empty-state">
                <Bookmark size={36} />
                <h2>첫 번째 단어를 기다리고 있어요</h2>
                <p>단어 카드의 책갈피를 눌러 나만의 단어장을 만들어 보세요.</p>
                <a href="#/dictionary" className="button primary">
                  단어 둘러보기 <ArrowRight size={17} />
                </a>
              </div>
            )}
          </div>
        ) : word ? (
          <div className="page word-page">
            <div className="breadcrumbs">
              <a href="#/dictionary">단어 사전</a>
              <ChevronRight size={13} />
              <span>{word.category}</span>
              <ChevronRight size={13} />
              <span>{word.name}</span>
            </div>
            <div className="word-heading">
              <div>
                <span className="tag">{word.category}</span>
                <h1>{word.name}</h1>
                <p>{word.english}</p>
              </div>
              <button
                className={`button ${saved.includes(word.id) ? "primary" : "secondary"}`}
                onClick={() => toggleSave(word.id)}
                aria-pressed={saved.includes(word.id)}
              >
                <Bookmark
                  size={17}
                  fill={saved.includes(word.id) ? "currentColor" : "none"}
                />
                {saved.includes(word.id)
                  ? "단어장에 담았어요"
                  : "단어장에 담기"}
              </button>
            </div>
            <p className="word-definition">{word.definition}</p>
            <div className="word-level">
              <div>
                <h2>나에게 맞는 깊이로 이해해요</h2>
                <p>
                  {level === "beginner"
                    ? "일상 속 이야기로 쉽고 가볍게."
                    : "실제 사용 맥락과 개념의 한계까지."}
                </p>
              </div>
              <LevelSwitch level={level} onChange={setLevel} />
            </div>
            {word.comic ? (
              <>
                <div className="comic-grid">
                  {word.comic[level].slice(0, 8).map((panel, i) => (
                    <article
                      className={`comic-panel panel-${i}`}
                      key={`${level}-${i}`}
                    >
                      <div className="comic-panel-header">
                        <span>{String(i + 1).padStart(2, "0")}</span>
                        <h3>{panel.title}</h3>
                      </div>
                      <button
                        className="scene-expand"
                        aria-label={`${i + 1}컷 크게 보기`}
                        onClick={() => setExpandedPanel(i)}
                      >
                        <Scene scene={panel.scene} index={i} />
                      </button>
                      <p>{panel.text}</p>
                    </article>
                  ))}
                </div>
                <p className="comic-note">
                  정적인 {word.comic[level].length}컷 만화 · 그림을 누르면 크게
                  볼 수 있어요 · 교육용 샘플
                </p>
              </>
            ) : (
              <div className="no-comic">
                <BookOpen size={28} />
                <div>
                  <h3>먼저 뜻풀이로 만나 보세요</h3>
                  <p>
                    아직 만화가 없는 단어예요. 보고 싶다면 제작을 요청해 주세요.
                  </p>
                </div>
                <button
                  className="button secondary"
                  onClick={() => {
                    setRequestText(`${word.name} 만화 제작`);
                    setModal("request");
                  }}
                >
                  만화 요청
                </button>
              </div>
            )}
            <section className="explanation">
              <h2>
                <Lightbulb size={22} /> 한 번 더 정리하면
              </h2>
              <p>{word[level]}</p>
              <div className="example">
                <span>이렇게 써요</span>
                <p>“{word.example}”</p>
              </div>
              <div className="caution">
                <CircleHelp size={19} />
                <p>
                  <strong>이것만은 기억해요.</strong> {word.caution}
                </p>
              </div>
            </section>
            <div className="word-source">
              <span>참고 출처</span>
              <a
                href={word.source.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {word.source.name} <ExternalLink size={13} />
              </a>
              <p>
                작성일 2026.09.08 · 시제품용 설명 초안 · 정식 공개 전 내용 검수
                예정
              </p>
            </div>
            <div className="section-heading related-heading">
              <h2>호기심을 이어 가요</h2>
              <a className="text-link" href="#/dictionary">
                전체 보기 <ArrowRight size={15} />
              </a>
            </div>
            {cards(
              terms
                .filter((t) => t.id !== word.id && t.category === word.category)
                .slice(0, 3),
            )}
          </div>
        ) : path === "/admin" ? (
          <Admin notify={setToast} />
        ) : path === "/roadmap" ? (
          <Roadmap />
        ) : (
          <div className="page empty-state">
            <BookOpen size={40} />
            <h1>아직 펼쳐지지 않은 페이지예요</h1>
            <a className="button primary" href="#/">
              홈으로 돌아가기
            </a>
          </div>
        )}
      </main>
      <footer className="site-footer">
        <div className="footer-top">
          <a className="brand footer-brand" href="#/">
            <span className="brand-mark">
              <BookOpen size={22} />
            </span>
            <span>
              stranger dictionary<span className="brand-dot">.</span>
            </span>
          </a>
          <p>낯선 단어가 익숙한 지식이 되는 곳.</p>
          <div>
            <a href="#/roadmap">
              서비스 로드맵 <ArrowUpRight size={13} />
            </a>
            <a href="#/admin">
              관리자 데모 <ShieldCheck size={13} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Stranger Dictionary. Stay curious.</span>
          <span>
            첫 번째 파일럿 · 샘플 콘텐츠 · 아직은 작지만, 매일 더 넓게.
          </span>
        </div>
      </footer>
      <nav className="mobile-bottom" aria-label="모바일 주 메뉴">
        {navItems.map((n) => (
          <a href={n.href} className={n.active ? "active" : ""} key={n.href}>
            <n.Icon size={20} />
            <span>{n.name}</span>
          </a>
        ))}
        <a href="#/roadmap" className={path === "/roadmap" ? "active" : ""}>
          <Compass size={20} />
          <span>로드맵</span>
        </a>
      </nav>
      {modal === "request" && (
        <Modal
          title="다음 페이지의 단어를 알려 주세요"
          onClose={() => setModal(null)}
        >
          <p>궁금한 단어나 만화로 보고 싶은 개념을 남겨 주세요.</p>
          <div className="notice subtle">
            <Info size={18} />
            <p>
              요청은 현재 브라우저에만 저장됩니다. 운영자에게 전송되지 않는
              데모입니다.
            </p>
          </div>
          <form onSubmit={requestWord}>
            {toast && (
              <p role="alert" className="notice">
                {toast}
              </p>
            )}
            <label>
              궁금한 단어
              <input
                autoFocus
                required
                maxLength={100}
                value={requestText}
                onChange={(e) => setRequestText(e.target.value)}
                placeholder="예: AI 에이전트"
              />
            </label>
            <button type="submit" className="button primary full-width">
              내 요청 목록에 저장 <ArrowRight size={16} />
            </button>
          </form>
          {requests.length > 0 && (
            <div className="request-list">
              <h3>이 기기에 저장한 요청</h3>
              {requests.map((r) => (
                <div key={r}>
                  <span>
                    <Check size={14} />
                    {r}
                  </span>
                  <button
                    className="icon-button"
                    aria-label={`${r} 요청 삭제`}
                    onClick={() => setRequests(requests.filter((x) => x !== r))}
                  >
                    <X size={15} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </Modal>
      )}
      {modal === "notifications" && (
        <Modal
          title="하루 한 단어, 아침의 작은 발견"
          onClose={() => setModal(null)}
        >
          <div className="notification-art">
            <Bell size={37} />
          </div>
          <p>알림에서는 짧은 뜻을, 사전에서는 깊은 이해를 만나세요.</p>
          <div className="notice">
            <Info size={19} />
            <p>
              <strong>웹 푸시는 아직 준비 중이에요.</strong>
              <br />
              지금은 알림 권한을 요청하거나 구독 정보를 수집하지 않습니다.
            </p>
          </div>
          <ul className="plain-list">
            <li>
              <Check size={16} /> 기본 하루 최대 1회, 원하는 시간에
            </li>
            <li>
              <Check size={16} /> 승인된 단어만, 선택한 난이도로
            </li>
            <li>
              <Check size={16} /> 언제든 간단하게 수신 해지
            </li>
          </ul>
          <a
            className="button primary full-width"
            href="#/roadmap"
            onClick={() => setModal(null)}
          >
            출시 로드맵 보기 <ArrowRight size={17} />
          </a>
        </Modal>
      )}
      {expandedPanel !== null && word?.comic && (
        <Modal
          title={`${expandedPanel + 1}컷 · ${word.comic[level][expandedPanel].title}`}
          onClose={() => setExpandedPanel(null)}
        >
          <div className="expanded-art">
            <Scene
              scene={word.comic[level][expandedPanel].scene}
              index={expandedPanel}
            />
          </div>
          <p>{word.comic[level][expandedPanel].text}</p>
        </Modal>
      )}
      {toast && (
        <div className="toast" role="status">
          <Info size={19} />
          <span>{toast}</span>
          <button
            className="icon-button"
            aria-label="메시지 닫기"
            onClick={() => setToast("")}
          >
            <X size={16} />
          </button>
        </div>
      )}
    </>
  );
}
function PlusIcon() {
  return (
    <span aria-hidden="true" className="plus-icon">
      +
    </span>
  );
}
function Roadmap() {
  const stages = [
    {
      name: "어디서나 열리는 사전",
      tag: "01 · 반응형 웹",
      state: "현재 파일럿",
      Icon: BookOpen,
      text: "PC와 모바일, 같은 주소에서 편하게 읽는 첫 사전입니다.",
      list: [
        "단어 검색·분야 탐색·두 난이도",
        "정적인 4~8컷 만화 뷰어",
        "기기 내 단어장·공개 검토 데모",
      ],
    },
    {
      name: "운영자의 판단이 담긴 콘텐츠",
      tag: "02 · 운영 시스템",
      state: "다음 단계",
      Icon: ShieldCheck,
      text: "데모를 실제 데이터베이스와 권한이 적용된 편집 시스템으로 연결합니다.",
      list: [
        "관리자 인증·서버 권한 검사",
        "출처 관리·대본 및 그림 승인·발행 이력",
        "초기 사전 확장·백업·내용 검수",
      ],
    },
    {
      name: "매일 아침, 새로운 발견",
      tag: "03 · 추천과 웹 푸시",
      state: "예정",
      Icon: Bell,
      text: "한국 시간 오전 8:50까지 검토 목록을 준비하고, 승인된 단어를 전합니다.",
      list: [
        "RSS/API 수집·중복 제거·가중 점수",
        "운영자 추천 상위 10개·최종 선정",
        "동의 기반 웹 푸시·해지·중복 발송 방지",
      ],
    },
    {
      name: "홈 화면에서 바로 만나요",
      tag: "04 · 설치형 웹앱 PWA",
      state: "예정",
      Icon: Smartphone,
      text: "사이트를 휴대폰 홈 화면에 설치해 앱처럼 사용할 수 있게 합니다.",
      list: [
        "HTTPS·설치 아이콘·독립 실행 화면",
        "선택한 공개 단어의 오프라인 읽기",
        "iOS·Android 실기기 설치·업데이트 검증",
      ],
    },
    {
      name: "우리의 사전을 하나의 앱으로",
      tag: "05 · 앱 스토어 출시",
      state: "검증 후 진행",
      Icon: Compass,
      text: "PWA 사용 경험을 검증한 뒤 Android와 iOS 출시 방식을 결정합니다.",
      list: [
        "TWA 또는 Capacitor 검토·네이티브 기능",
        "개발자 계정·서명·개인정보 정책·스토어 심사",
        "내부 테스트 후 단계적 출시 · 심사 통과 보장 없음",
      ],
    },
  ];
  return (
    <div className="page roadmap-page">
      <div className="eyebrow">
        <Compass size={16} /> OUR NEXT CHAPTER
      </div>
      <h1>
        작은 사전에서,
        <br />
        매일 함께하는 앱으로.
      </h1>
      <p className="page-intro">
        읽기 좋은 웹을 먼저 만들고, 검증된 경험을 앱으로 넓혀 갑니다.
      </p>
      <div className="notice subtle">
        <Info size={19} />
        <p>
          현재는 웹 파일럿입니다. 자동 수집·푸시·PWA 설치·스토어 앱은 아직
          제공하지 않습니다. 일정은 각 단계 검증 후 확정합니다.
        </p>
      </div>
      <div className="roadmap-list">
        {stages.map((s, i) => (
          <article key={s.tag}>
            <div className={`roadmap-marker ${i === 0 ? "current" : ""}`}>
              <s.Icon size={24} />
            </div>
            <div className="roadmap-content">
              <div className="row-between">
                <span className="eyebrow">{s.tag}</span>
                <span className={`tag ${i ? "neutral" : ""}`}>{s.state}</span>
              </div>
              <h2>{s.name}</h2>
              <p>{s.text}</p>
              <ul>
                {s.list.map((l) => (
                  <li key={l}>
                    <Check size={15} />
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <div className="roadmap-last">
        <Leaf size={25} />
        <div>
          <h3>변하지 않는 한 가지</h3>
          <p>
            영상이나 움직임 없이, 정적인 만화로 쉽게 이해하는 사전.
            <br />
            카카오톡 연동은 서비스가 안정된 이후에 검토합니다.
          </p>
        </div>
      </div>
      <a
        className="text-link"
        href="https://github.com/taedonghan/new-word-learning/blob/genspark_ai_developer/ROADMAP.md"
        target="_blank"
        rel="noopener noreferrer"
      >
        상세 개발 로드맵 Markdown 보기 <ExternalLink size={15} />
      </a>
    </div>
  );
}
