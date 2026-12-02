import './globals.css';

export const metadata = {
  title: '오늘의 시사 | MSIT 인턴 자료실',
  description: '인턴들이 함께 읽고 나누는 시사 자료와 용어 모음입니다.'
};

const navigation = [
  { href: '/MSIT/', label: '홈' },
  { href: '/MSIT/today/', label: '오늘의 시사' },
  { href: '/MSIT/water-environment-energy/', label: '물·환경·에너지' },
  { href: '/MSIT/glossary/', label: '용어사전' }
];

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <div className="site-shell">
          <header className="site-header">
            <a className="brand" href="/MSIT/" aria-label="MSIT 인턴 자료실 홈">
              <span className="brand-mark">M</span><span>인턴 자료실</span>
            </a>
            <nav className="main-nav" aria-label="주 메뉴">
              {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
            </nav>
          </header>
          <main>{children}</main>
          <footer className="site-footer">함께 읽고, 함께 나누는 오늘의 이야기</footer>
        </div>
      </body>
    </html>
  );
}
