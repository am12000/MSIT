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
      <article className="article-card" style={{ marginTop: 24 }}>
        <div className="card-topline">
          <span className="category-pill">바이오·AI</span>
          <time dateTime="2025-04-24">2025.04.24</time>
        </div>
        <h3>AI 신약 개발 관건은 &apos;데이터 공유&apos;…K바이오 선순환 생태계 구축</h3>
        <p>
                              AI 신약 개발에서는 성공한 결과뿐 아니라 실패한 연구 데이터(네거티브 데이터)까지 공유해야 편향 없는 AI 모델을 만들 수 있다. KISTI는 난치성 암, 대사질환, 치매, 천연물 신약 4개 분야의 연구 데이터를 수집해 연구자들이 활용할 파운데이션 모델 개발을 추진한다는 내용이다.
        </p>
        <p style={{ marginTop: 14, fontSize: 11 }}>
          출처: <a href="https://www.mt.co.kr/thebio/2025/04/24/2025042417165053608" target="_blank" rel="noreferrer">머니투데이 원문</a>
        </p>
      </article>
    </section>
  );
}
