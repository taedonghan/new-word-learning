import { test, expect } from "@playwright/test";

test("home contains original static art and navigates through alias search", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("내 언어로");
  await expect(
    page.locator("video, svg animate, svg animateTransform"),
  ).toHaveCount(0);
  await page.getByRole("textbox", { name: "궁금한 단어 검색" }).fill("소타");
  await page.getByRole("button", { name: "검색하기", exact: true }).click();
  await expect(page.locator(".term-card")).toHaveCount(1);
  await page.locator(".card-body").click();
  await expect(page.locator("h1")).toHaveText("SOTA");
  await expect(page.locator(".comic-panel")).toHaveCount(4);
});

test("category navigation and search empty state", async ({ page }) => {
  await page.goto("/#/dictionary");
  await page.getByRole("button", { name: "경제·생활", exact: true }).click();
  await expect(page.locator(".term-card")).toHaveCount(2);
  await page
    .getByRole("textbox", { name: "사전 검색", exact: true })
    .fill("찾지못할단어");
  await page.getByRole("button", { name: "검색", exact: true }).click();
  await expect(page.getByText("아직 사전에 없는 단어예요")).toBeVisible();
  await page.getByRole("button", { name: "검색 초기화" }).click();
  await expect(page.locator(".term-card")).toHaveCount(2);
});

test("reading levels persist and comic expansion is dismissible", async ({
  page,
}) => {
  await page.goto("/#/word/sota");
  await page
    .locator(".word-level")
    .getByRole("button", { name: "숙련자" })
    .click();
  await expect(page.locator(".comic-panel").first()).toContainText(
    "우리 모델은 SOTA입니다",
  );
  await page.reload();
  await expect(
    page.locator(".word-level").getByRole("button", { name: "숙련자" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "1컷 크게 보기" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "1컷 크게 보기" }),
  ).toBeFocused();
});

test("bookmarks persist and can be removed", async ({ page }) => {
  await page.goto("/#/word/sota");
  await page
    .getByRole("button", { name: "단어장에 담기", exact: true })
    .click();
  await page.goto("/#/saved");
  await expect(page.locator(".term-card")).toHaveCount(1);
  await page.reload();
  await expect(page.locator(".term-card")).toHaveCount(1);
  await page.getByRole("button", { name: "SOTA 저장 해제" }).click();
  await expect(page.getByText("첫 번째 단어를 기다리고 있어요")).toBeVisible();
});

test("word request saves locally, detects duplicates and deletes", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "단어 요청하기", exact: true })
    .click();
  await page.getByLabel("궁금한 단어", { exact: true }).fill("AI 에이전트");
  await page.getByRole("button", { name: "내 요청 목록에 저장" }).click();
  await expect(page.locator(".request-list")).toContainText("AI 에이전트");
  await page.getByLabel("궁금한 단어", { exact: true }).fill("AI 에이전트");
  await page.getByRole("button", { name: "내 요청 목록에 저장" }).click();
  await expect(page.getByRole("dialog").getByRole("alert")).toContainText(
    "이미 저장한 요청",
  );
  await expect(page.locator(".request-list>div")).toHaveCount(1);
  await page.getByRole("button", { name: "AI 에이전트 요청 삭제" }).click();
  await expect(page.locator(".request-list")).toHaveCount(0);
});

test("text-only entries are explicitly labeled and can request comics", async ({
  page,
}) => {
  await page.goto("/#/word/api");
  await expect(page.locator(".comic-panel")).toHaveCount(0);
  await page.getByRole("button", { name: "만화 요청", exact: true }).click();
  await expect(page.getByLabel("궁금한 단어", { exact: true })).toHaveValue(
    "API 만화 제작",
  );
});

test("admin decisions persist without implying actual publication", async ({
  page,
}) => {
  await page.goto("/#/admin");
  await expect(
    page.getByText("공개 관리자 데모 · 이 브라우저에만 저장됩니다"),
  ).toBeVisible();
  await page.getByLabel("검토 결정").selectOption("보류");
  await page.getByLabel("검토 메모").fill("다음 주 출처를 더 확인");
  await page.getByLabel("다시 검토할 날짜").fill("2026-10-01");
  await page.getByRole("button", { name: "검토 내용 저장" }).click();
  await page.reload();
  await expect(page.getByLabel("검토 결정")).toHaveValue("보류");
  await expect(page.getByLabel("검토 메모")).toHaveValue(
    "다음 주 출처를 더 확인",
  );
  await expect(page.getByLabel("다시 검토할 날짜")).toHaveValue("2026-10-01");
});

test("sources can be added, edited and disabled with persistence", async ({
  page,
}) => {
  await page.goto("/#/admin");
  await page.getByRole("button", { name: /수집 출처/ }).click();
  await page.getByRole("button", { name: "출처 추가" }).click();
  await page.getByLabel("출처 이름").fill("테스트 공식 블로그");
  await page.getByLabel("사이트 주소").fill("https://example.com/feed");
  await page.getByLabel("이용 조건·운영 메모").fill("약관 확인 전 수집 금지");
  await page.getByRole("button", { name: "출처 저장", exact: true }).click();
  const source = page
    .locator(".source-list article")
    .filter({ hasText: "테스트 공식 블로그" });
  await expect(source).toBeVisible();
  await source.getByRole("button", { name: "수정", exact: true }).click();
  await page.getByLabel("출처 이름").fill("수정한 블로그");
  await page.getByRole("button", { name: "출처 저장", exact: true }).click();
  await page.getByRole("switch", { name: "수정한 블로그 활성 설정" }).click();
  await page.reload();
  await page.getByRole("button", { name: /수집 출처/ }).click();
  await expect(
    page.getByRole("switch", { name: "수정한 블로그 활성 설정" }),
  ).toHaveAttribute("aria-checked", "false");
});

test("source form rejects unsafe links and duplicate URLs", async ({
  page,
}) => {
  await page.goto("/#/admin");
  await page.getByRole("button", { name: /수집 출처/ }).click();
  await page.getByRole("button", { name: "출처 추가" }).click();
  await page.getByLabel("출처 이름").fill("나쁜 주소");
  await page.getByLabel("사이트 주소").fill("javascript:alert(1)");
  await page.getByRole("button", { name: "출처 저장", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("올바른 HTTP(S)");
  await expect(page.locator(".source-list article")).toHaveCount(3);
  await page.getByLabel("사이트 주소").fill("https://www.bok.or.kr/");
  await page.getByRole("button", { name: "출처 저장", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("이미 등록된");
});

test("storage failures are shown and request text is retained", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException("full", "QuotaExceededError");
    };
  });
  await page
    .getByRole("button", { name: "단어 요청하기", exact: true })
    .click();
  await page.getByLabel("궁금한 단어", { exact: true }).fill("보존할 단어");
  await page.getByRole("button", { name: "내 요청 목록에 저장" }).click();
  await expect(page.getByRole("dialog").getByRole("alert")).toContainText(
    "저장하지 못했어요",
  );
  await expect(page.getByLabel("궁금한 단어", { exact: true })).toHaveValue(
    "보존할 단어",
  );
  await expect(page.locator(".request-list")).toHaveCount(0);
});

test("corrupt local values recover safely", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => {
    localStorage.setItem("sd:saved", '{"bad":true}');
    localStorage.setItem("sd:level", "null");
    localStorage.setItem("sd:reviews", '{"sota":null}');
    localStorage.setItem("sd:sources", "not-json");
  });
  await page.goto("/#/admin");
  await page.reload();
  await expect(page.getByLabel("검토 결정")).toHaveValue("검토 대기");
  await page.goto("/#/saved");
  await expect(page.getByText("첫 번째 단어를 기다리고 있어요")).toBeVisible();
});

test("skip link changes focus but does not break the hash route", async ({
  page,
}) => {
  await page.goto("/#/dictionary");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#\/dictionary$/);
  await expect(page.locator("main")).toBeFocused();
});

test("notifications honestly state unavailability and link to roadmap", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "알림 안내" }).click();
  await expect(page.getByRole("dialog")).toContainText(
    "웹 푸시는 아직 준비 중이에요.",
  );
  await page.getByRole("link", { name: "출시 로드맵 보기" }).click();
  await expect(page.locator(".roadmap-content")).toHaveCount(5);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

for (const width of [360, 390, 768, 1440]) {
  test(`all key routes fit viewport ${width}px without horizontal overflow`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.setViewportSize({ width, height: 900 });
    for (const route of [
      "/",
      "/dictionary",
      "/word/sota",
      "/word/carbon-neutral",
      "/word/api",
      "/saved",
      "/admin",
      "/roadmap",
    ]) {
      await page.goto(`/#${route}`);
      await expect(page.locator("main h1")).toBeVisible();
      const dimensions = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        width: window.innerWidth,
      }));
      expect(dimensions.scroll, route).toBeLessThanOrEqual(dimensions.width);
    }
    expect(errors).toEqual([]);
  });
}
