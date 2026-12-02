export const metadata = { title: '오늘의 시사 | MSIT 인턴 자료실' };

export default function TodayPage() {
  return (
    <section className="simple-page">
      <p className="eyebrow">TODAY&apos;S BRIEFING</p>
      <h1>오늘의 시사</h1>
      <p className="page-intro">함께 읽고 싶은 오늘의 주요 자료를 모아 보세요.</p>
      <div className="empty-card">
        <span className="empty-icon">✦</span>
        <h2>새로운 자료를 준비하고 있어요</h2>
        <p>읽을거리가 등록되면 이곳에서 확인할 수 있습니다.</p>
      </div>
    </section>
  );
}
