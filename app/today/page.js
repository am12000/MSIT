export const metadata = { title: '오늘의 시사 | MSIT 인턴 자료실' };

export default function TodayPage() {
  return (
    <section className="simple-page">
      <p className="eyebrow">TODAY&apos;S BRIEFING</p>
      <h1>오늘의 시사</h1>
      <p className="page-intro">함께 읽고 싶은 오늘의 주요 자료를 모아 보세요.</p>
      <article className="article-card" style={{ marginTop: 42 }}>
        <div className="card-topline">
          <span className="category-pill">통신정책</span>
          <time dateTime="2026-12-03">2026.12.03</time>
        </div>
        <h3>통신 3사, 12월부터 5G SA 순차 도입</h3>
        <p>
          과학기술정보통신부는 통신 3사가 12월부터 5G 단독모드(SA) 서비스를
          순차 도입한다고 밝혔다. SA는 LTE망을 거치지 않고 5G망만으로 통신해
          지연시간이 줄고 배터리 효율이 높아진다. 정부는 주파수 재할당 조건에
          SA 도입을 포함해 전환을 유도해왔다.
        </p>
        <p style={{ marginTop: 14, fontSize: 11 }}>
          AI 요약 초안을 원문과 대조해 수정함
        </p>
      </article>
    </section>
  );
}
