const latestItem = {
  date: '2026. 12. 02',
  title: '기술과 사회의 변화를 함께 살펴보는 시사 자료',
  category: '과학기술'
};

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <p className="eyebrow">MSIT INTERN BRIEFING</p>
        <h1>오늘의 이슈를 함께 읽고<br />더 넓은 시야를 나눠요.</h1>
        <p className="hero-copy">인턴들이 함께 모은 시사 자료와 꼭 알아둘 용어를 한곳에서 확인해 보세요.</p>
      </section>
      <section className="content-section" aria-labelledby="latest-heading">
        <div className="section-heading">
          <div><p className="eyebrow">LATEST UPDATE</p><h2 id="latest-heading">최근 자료</h2></div>
          <span className="section-note">새로운 관점을 발견해 보세요</span>
        </div>
        <article className="article-card">
          <div className="card-topline"><time dateTime="2026-12-02">{latestItem.date}</time><span className="category-pill">{latestItem.category}</span></div>
          <h3>{latestItem.title}</h3>
          <p>우리 주변의 변화가 어떤 의미를 갖는지 차근차근 살펴봅니다.</p>
          <span className="card-arrow" aria-hidden="true">↗</span>
        </article>
      </section>
    </>
  );
}
