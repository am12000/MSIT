export const metadata = { title: '용어사전 | MSIT 인턴 자료실' };

const terms = [
  { term: '디지털 전환', definition: '디지털 기술을 활용해 일하는 방식과 서비스를 바꾸는 과정' },
  { term: '인공지능', definition: '컴퓨터가 학습과 추론 등 지능이 필요한 일을 수행하도록 하는 기술' },
  { term: '오픈소스', definition: '누구나 소스 코드를 살펴보고 사용하거나 개선할 수 있도록 공개한 소프트웨어' }
];

export default function GlossaryPage() {
  return (
    <section className="simple-page">
      <p className="eyebrow">QUICK REFERENCE</p>
      <h1>용어사전</h1>
      <p className="page-intro">시사 자료를 읽을 때 알아두면 좋은 표현을 정리했어요.</p>
      <dl className="term-list">
        {terms.map((item) => (
          <div className="term-item" key={item.term}>
            <dt>{item.term}</dt><dd>{item.definition}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
