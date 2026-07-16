"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type Role = "student" | "teacher" | "parent" | "admin";
type DashboardItem = { label: string; icon: string; description: string };

const roleMeta: Record<Role, { label: string; code: string; greeting: string }> = {
  student: { label: "Öğrenci", code: "YKS-2401", greeting: "Merhaba, Eylül" },
  teacher: { label: "Öğretmen", code: "HOC-102", greeting: "Merhaba, Burak Hocam" },
  parent: { label: "Veli", code: "VEL-2401", greeting: "Merhaba, Selin Hanım" },
  admin: { label: "Yönetici", code: "ADM-001", greeting: "Yönetim Merkezi" },
};

const dashboardItems: Record<Role, DashboardItem[]> = {
  student: [
    { label: "Genel Bakış", icon: "⌂", description: "Bugünkü programın, hedeflerin ve son durumun." },
    { label: "Ders Programım", icon: "▦", description: "Rehber öğretmenin tarafından sana özel hazırlanan haftalık plan." },
    { label: "Deneme Sonuçları", icon: "↗", description: "Yayın bazında netlerin, sıralaman ve gelişim analizin." },
    { label: "Ödevler", icon: "✓", description: "Bekleyen, tamamlanan ve yaklaşan teslim tarihli çalışmaların." },
    { label: "Notlarım", icon: "A", description: "Ders bazında sınav, performans ve öğretmen notların." },
    { label: "Devamsızlık", icon: "◷", description: "Ders katılımın ve kalan devamsızlık hakkın." },
    { label: "Materyaller", icon: "↓", description: "PDF föyler, konu anlatımları ve soru çözüm dosyaları." },
    { label: "Online Etüt", icon: "+", description: "Eksik konuların için uygun öğretmenden etüt talep et." },
    { label: "Mesajlar", icon: "✉", description: "Öğretmenlerinden gelen mesajlar ve duyurular." },
    { label: "Profil", icon: "○", description: "Kişisel bilgilerin, hedef bölümün ve iletişim tercihlerin." },
  ],
  teacher: [
    { label: "Genel Bakış", icon: "⌂", description: "Derslerin, bekleyen işlemler ve sınıf performansı." },
    { label: "Ders Programı", icon: "▦", description: "Haftalık ders ve etüt programın." },
    { label: "Yoklama Al", icon: "✓", description: "Sınıf yoklamasını hızlıca tamamla." },
    { label: "Not Girişi", icon: "A", description: "Öğrenci notlarını ders ve sınav bazında kaydet." },
    { label: "Ödev Oluştur", icon: "+", description: "Sınıfa veya öğrenciye özel ödev tanımla." },
    { label: "Performans", icon: "↗", description: "Öğrencilerin gelişim ve risk raporlarını incele." },
    { label: "Duyuru Gönder", icon: "✦", description: "Sınıf, öğrenci veya velilere duyuru gönder." },
    { label: "Materyal Yükle", icon: "↑", description: "PDF ve ders materyallerini öğrencilerle paylaş." },
  ],
  parent: [
    { label: "Genel Bakış", icon: "⌂", description: "Çocuğunuzun akademik özeti ve önemli bildirimler." },
    { label: "Notlar", icon: "A", description: "Ders bazında güncel not ve performans durumu." },
    { label: "Devamsızlık", icon: "◷", description: "Ders katılımı ve devamsızlık detayları." },
    { label: "Deneme Analizi", icon: "↗", description: "Net gelişimi, sıralama ve konu eksiği analizi." },
    { label: "Mesajlar", icon: "✉", description: "Öğretmen ve rehberlik birimi mesajları." },
    { label: "Aidat Durumu", icon: "₺", description: "Ödeme takvimi, makbuzlar ve kalan bakiye." },
    { label: "Randevu Al", icon: "+", description: "Öğretmen veya rehberlik görüşmesi planlayın." },
  ],
  admin: [
    { label: "Genel Bakış", icon: "⌂", description: "Kurumun akademik, operasyonel ve finansal özeti." },
    { label: "Öğrenci Kayıt", icon: "+", description: "Yeni öğrenci oluştur ve sınıfa ata." },
    { label: "Öğretmenler", icon: "○", description: "Öğretmen kadrosu, branşlar ve yetkilendirmeler." },
    { label: "Sınıflar", icon: "▦", description: "Sınıf oluştur, kontenjan ve seviye yönet." },
    { label: "Ders Programı", icon: "▤", description: "Sınıf ve öğretmen programlarını planla." },
    { label: "Kullanıcılar", icon: "⌘", description: "Rol, erişim ve özel kod yönetimi." },
    { label: "Duyurular", icon: "✦", description: "Kurum genelinde hedefli duyuru yayınla." },
    { label: "Finans", icon: "₺", description: "Ödeme, aidat ve tahsilat takibi." },
    { label: "Raporlama", icon: "↗", description: "Akademik ve operasyonel raporları dışa aktar." },
  ],
};

const rankings = [
  { rank: 1, name: "Duru Aydın", net: "112,75", className: "12-A", tone: "lime" },
  { rank: 2, name: "Mert Arslan", net: "110,50", className: "12-B", tone: "cream" },
  { rank: 3, name: "Zeynep Kaya", net: "108,25", className: "12-A", tone: "coral" },
];

const schedule = [
  { time: "09:00", course: "TYT Matematik", detail: "Problemler · Salon 4", color: "lime" },
  { time: "11:00", course: "AYT Fizik", detail: "Elektrik · Lab 2", color: "mint" },
  { time: "14:30", course: "Türkçe Etüt", detail: "Paragraf · Online", color: "coral" },
  { time: "17:00", course: "Bireysel Çalışma", detail: "80 soru hedefi", color: "cream" },
];

function formatTime(total: number) {
  const minutes = Math.floor(total / 60).toString().padStart(2, "0");
  const seconds = (total % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function Countdown() {
  const [days, setDays] = useState(0);

  useEffect(() => {
    const update = () => {
      const target = new Date("2027-06-19T10:15:00+03:00").getTime();
      setDays(Math.max(0, Math.ceil((target - Date.now()) / 86_400_000)));
    };
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="countdown-card" aria-label={`2027 YKS hedef tarihine ${days} gün kaldı`}>
      <span className="eyebrow light">2027 YKS HEDEFİ</span>
      <div className="countdown-number">{days}</div>
      <div className="countdown-copy">gün kaldı</div>
      <div className="countdown-track"><span style={{ width: "42%" }} /></div>
      <small>Hedef tarih: 19 Haziran · ÖSYM takvimi açıklandığında güncellenir.</small>
    </div>
  );
}

function Pomodoro({ compact = false }: { compact?: boolean }) {
  const [mode, setMode] = useState<"focus" | "break">("focus");
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSeconds((value) => {
        if (value <= 1) {
          setRunning(false);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const chooseMode = (next: "focus" | "break") => {
    setMode(next);
    setRunning(false);
    setSeconds(next === "focus" ? 25 * 60 : 5 * 60);
  };

  return (
    <div className={`pomodoro ${compact ? "compact" : ""}`}>
      <div className="pomodoro-top">
        <div>
          <span className="eyebrow">ODAK SAYACI</span>
          <h3>{mode === "focus" ? "Şimdi odaklan" : "Kısa bir nefes"}</h3>
        </div>
        <span className={`status-dot ${running ? "active" : ""}`} />
      </div>
      <div className="timer-modes" role="tablist" aria-label="Sayaç modu">
        <button className={mode === "focus" ? "active" : ""} onClick={() => chooseMode("focus")}>25 dk odak</button>
        <button className={mode === "break" ? "active" : ""} onClick={() => chooseMode("break")}>5 dk mola</button>
      </div>
      <div className="timer-value" aria-live="polite">{formatTime(seconds)}</div>
      <div className="timer-actions">
        <button className="primary-btn dark" onClick={() => setRunning((value) => !value)}>
          {running ? "Duraklat" : seconds === 0 ? "Yeniden başlat" : "Başlat"}
        </button>
        <button className="icon-btn" aria-label="Sayacı sıfırla" onClick={() => { setRunning(false); setSeconds(mode === "focus" ? 25 * 60 : 5 * 60); }}>↺</button>
      </div>
    </div>
  );
}

function LoginModal({ onClose, onLogin }: { onClose: () => void; onLogin: (role: Role) => void }) {
  const [role, setRole] = useState<Role>("student");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (code.trim().toUpperCase() !== roleMeta[role].code) {
      setError(`Bu kod ${roleMeta[role].label.toLocaleLowerCase("tr-TR")} hesabıyla eşleşmiyor.`);
      return;
    }
    onLogin(role);
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <div className="login-modal" role="dialog" aria-modal="true" aria-labelledby="login-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Giriş penceresini kapat">×</button>
        <span className="eyebrow">GÜVENLİ PORTAL</span>
        <h2 id="login-title">Sana özel alana gir</h2>
        <p>Rolünü seç, kurum tarafından verilen özel kodunu yaz.</p>
        <div className="role-tabs" role="tablist" aria-label="Kullanıcı rolü">
          {(Object.keys(roleMeta) as Role[]).map((item) => (
            <button key={item} className={role === item ? "active" : ""} onClick={() => { setRole(item); setError(""); }}>
              {roleMeta[item].label}
            </button>
          ))}
        </div>
        <form onSubmit={submit}>
          <label htmlFor="access-code">Özel erişim kodu</label>
          <div className="code-input-wrap">
            <span>⌁</span>
            <input id="access-code" autoFocus autoComplete="off" value={code} onChange={(event) => { setCode(event.target.value); setError(""); }} placeholder="Örn. YKS-2401" />
          </div>
          {error && <div className="form-error" role="alert">{error}</div>}
          <button className="primary-btn full" type="submit">Panele giriş yap <span>→</span></button>
        </form>
        <div className="demo-code"><span>Demo kodu</span><button onClick={() => setCode(roleMeta[role].code)}>{roleMeta[role].code}</button></div>
        <small>Kodunuzu kimseyle paylaşmayın. Yardım için öğrenci işleriyle iletişime geçin.</small>
      </div>
    </div>
  );
}

function DashboardOverview({ role }: { role: Role }) {
  if (role === "teacher") {
    return (
      <>
        <div className="metric-grid">
          <Metric label="Bugünkü ders" value="4" note="İlki 09:00’da" tone="lime" />
          <Metric label="Bekleyen yoklama" value="2" note="12-A ve 12-C" tone="coral" />
          <Metric label="Ödev kontrolü" value="18" note="7 yeni teslim" tone="mint" />
          <Metric label="Riskli öğrenci" value="5" note="Rapor hazır" tone="cream" />
        </div>
        <div className="dashboard-grid two-one">
          <div className="panel-card"><PanelHeading kicker="BUGÜN" title="Ders akışınız" action="Takvimi aç" /><ScheduleList teacher /></div>
          <div className="panel-card alert-card"><span className="eyebrow">AKILLI UYARI</span><h3>5 öğrenci son 3 denemede düşüşte</h3><p>Konu bazlı raporu inceleyip bireysel çalışma planı atayabilirsiniz.</p><button className="text-btn">Raporu incele →</button></div>
        </div>
      </>
    );
  }

  if (role === "parent") {
    return (
      <>
        <div className="student-banner parent-banner"><div><span className="eyebrow light">ÖĞRENCİ ÖZETİ</span><h2>Eylül Demir hedefe doğru ilerliyor.</h2><p>Bu hafta planlanan 24 saatin 21,5 saatini tamamladı.</p></div><div className="student-score"><strong>89%</strong><span>plan uyumu</span></div></div>
        <div className="metric-grid">
          <Metric label="Son deneme" value="94,25" note="+6,50 net" tone="lime" />
          <Metric label="Kurum sırası" value="12." note="5 basamak yükseldi" tone="mint" />
          <Metric label="Devamsızlık" value="2 gün" note="Son 30 gün" tone="coral" />
          <Metric label="Aidat" value="Güncel" note="Sonraki: 5 Ağustos" tone="cream" />
        </div>
        <div className="dashboard-grid two-one"><div className="panel-card"><PanelHeading kicker="DENEME GELİŞİMİ" title="Net değişimi" action="Tüm analiz" /><ScoreChart /></div><div className="panel-card"><PanelHeading kicker="MESAJLAR" title="Öğretmenden not" /><blockquote>“Eylül özellikle geometri tarafında çok iyi ilerliyor. Bu hafta problem rutinini koruması önemli.”</blockquote><p className="quote-by">Burak Kaya · Rehber Öğretmen</p></div></div>
      </>
    );
  }

  if (role === "admin") {
    return (
      <>
        <div className="metric-grid">
          <Metric label="Aktif öğrenci" value="486" note="12 yeni kayıt" tone="lime" />
          <Metric label="Öğretmen" value="34" note="8 branş" tone="mint" />
          <Metric label="Bu ay tahsilat" value="₺1,24M" note="%92 tamamlandı" tone="cream" />
          <Metric label="Kurum net ort." value="78,4" note="+4,2 artış" tone="coral" />
        </div>
        <div className="dashboard-grid two-one"><div className="panel-card"><PanelHeading kicker="KURUM PERFORMANSI" title="Sınıf bazlı net ortalaması" action="Rapor al" /><AdminBars /></div><div className="panel-card"><PanelHeading kicker="HIZLI İŞLEMLER" title="Bugün ne yapalım?" /><div className="quick-stack"><button><span>＋</span> Yeni öğrenci kaydı</button><button><span>▦</span> Program oluştur</button><button><span>✦</span> Duyuru yayınla</button><button><span>↗</span> Finans raporu</button></div></div></div>
      </>
    );
  }

  return (
    <>
      <div className="student-banner"><div><span className="eyebrow light">BUGÜNÜN ODAĞI</span><h2>Ritmini koru, Eylül.</h2><p>Bugünkü planının %68’i tamamlandı. Sonraki dersin 14:30’da.</p></div><div className="student-score"><strong>94,25</strong><span>son deneme neti</span></div></div>
      <div className="metric-grid">
        <Metric label="Bu hafta çalışma" value="21,5 sa" note="Hedefin %89’u" tone="lime" />
        <Metric label="Bugünkü ders" value="4" note="2 tanesi tamamlandı" tone="mint" />
        <Metric label="Kurum sırası" value="12." note="5 basamak yükseldin" tone="cream" />
        <Metric label="Bekleyen ödev" value="3" note="En yakını yarın" tone="coral" />
      </div>
      <div className="dashboard-grid two-one">
        <div className="panel-card"><PanelHeading kicker="SANA ÖZEL PROGRAM" title="Bugünün akışı" action="Haftayı gör" /><ScheduleList /></div>
        <Pomodoro compact />
      </div>
      <div className="dashboard-grid two-one lower-grid">
        <div className="panel-card"><PanelHeading kicker="SON DENEME · 3D TYT" title="Net gelişimin" action="Detaylı analiz" /><ScoreChart /></div>
        <div className="panel-card"><PanelHeading kicker="YAKLAŞANLAR" title="Ödev ve etütler" /><div className="task-list"><div><span className="task-check">✓</span><p><strong>Paragraf · 80 soru</strong><small>Bugün · 20:00</small></p></div><div><span className="task-check empty" /><p><strong>Fonksiyonlar föyü</strong><small>Yarın · 18:00</small></p></div><div><span className="task-check empty" /><p><strong>Fizik birebir etüt</strong><small>Cuma · 16:30</small></p></div></div></div>
      </div>
    </>
  );
}

function Metric({ label, value, note, tone }: { label: string; value: string; note: string; tone: string }) {
  return <div className={`metric-card ${tone}`}><span>{label}</span><strong>{value}</strong><small>{note}</small></div>;
}

function PanelHeading({ kicker, title, action }: { kicker: string; title: string; action?: string }) {
  return <div className="panel-heading"><div><span className="eyebrow">{kicker}</span><h3>{title}</h3></div>{action && <button>{action} →</button>}</div>;
}

function ScheduleList({ teacher = false }: { teacher?: boolean }) {
  const rows = teacher ? [
    { time: "09:00", course: "12-A · TYT Matematik", detail: "Problemler · Salon 4", color: "lime" },
    { time: "11:15", course: "12-C · AYT Matematik", detail: "Türev · Salon 2", color: "mint" },
    { time: "14:00", course: "Bireysel Rehberlik", detail: "Eylül Demir · Oda 3", color: "coral" },
  ] : schedule;
  return <div className="schedule-list">{rows.map((item) => <div key={`${item.time}-${item.course}`}><time>{item.time}</time><span className={`schedule-mark ${item.color}`} /><p><strong>{item.course}</strong><small>{item.detail}</small></p><button aria-label={`${item.course} detayını aç`}>›</button></div>)}</div>;
}

function ScoreChart() {
  const values = [62, 68, 66, 77, 81, 94];
  return <div className="score-chart"><div className="chart-bars">{values.map((value, index) => <div key={value + index} className={index === values.length - 1 ? "current" : ""}><span style={{ height: `${value}%` }}><b>{value}</b></span><small>D{index + 1}</small></div>)}</div><div className="chart-note"><span>Son 6 deneme</span><strong>+32,25 net</strong></div></div>;
}

function AdminBars() {
  const rows = [{ label: "12-A", value: 88 }, { label: "12-B", value: 82 }, { label: "12-C", value: 76 }, { label: "Mezun-A", value: 91 }];
  return <div className="admin-bars">{rows.map((row) => <div key={row.label}><span>{row.label}</span><div><i style={{ width: `${row.value}%` }} /></div><strong>{row.value},0</strong></div>)}</div>;
}

function GenericPanel({ item, role }: { item: DashboardItem; role: Role }) {
  const examples = role === "student" ? ["Yeni içerik ve görevler burada listelenir.", "Öğretmen atamaları yalnızca ilgili öğrenci tarafından görülür.", "Tüm değişiklikler tarih ve durum bilgisiyle sunulur."] : role === "teacher" ? ["Sınıf ve öğrencilerinizi filtreleyebilirsiniz.", "Toplu veya bireysel işlem başlatabilirsiniz.", "Son güncellemeler otomatik olarak raporlanır."] : role === "parent" ? ["Yalnızca bağlı öğrencinizin verilerini görürsünüz.", "Öğretmen notları ve bildirimler tek akışta sunulur.", "Görüşme ve ödeme adımları buradan tamamlanır."] : ["Yetkinize göre kayıtları filtreleyebilirsiniz.", "Değişiklikler işlem geçmişine kaydedilir.", "Raporları görüntüleyebilir ve dışa aktarabilirsiniz."];
  return <div className="generic-panel"><div className="generic-hero"><span className="generic-icon">{item.icon}</span><div><span className="eyebrow">{roleMeta[role].label.toLocaleUpperCase("tr-TR")} MODÜLÜ</span><h2>{item.label}</h2><p>{item.description}</p></div><button className="primary-btn dark">Yeni işlem <span>＋</span></button></div><div className="generic-grid">{examples.map((text, index) => <div key={text}><span>0{index + 1}</span><p>{text}</p></div>)}</div><div className="empty-table"><div className="table-head"><span>Son işlemler</span><button>Filtrele</button></div>{["Bugün, 10:24", "Dün, 16:40", "14 Tem, 09:15"].map((date, index) => <div className="table-row" key={date}><span className="row-icon">{item.icon}</span><p><strong>{item.label} kaydı #{240 + index}</strong><small>{index === 0 ? "Güncellendi" : index === 1 ? "Tamamlandı" : "Görüntülendi"}</small></p><time>{date}</time><button>•••</button></div>)}</div></div>;
}

function Dashboard({ role, onLogout }: { role: Role; onLogout: () => void }) {
  const [active, setActive] = useState("Genel Bakış");
  const items = dashboardItems[role];
  const selected = items.find((item) => item.label === active) ?? items[0];

  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <button className="brand sidebar-brand" onClick={onLogout} aria-label="Ana sayfaya dön"><span className="brand-mark">P</span><span>PUSULA<small>AKADEMİ</small></span></button>
        <nav aria-label={`${roleMeta[role].label} paneli menüsü`}>
          <span className="sidebar-label">MENÜ</span>
          {items.map((item) => <button key={item.label} className={active === item.label ? "active" : ""} onClick={() => setActive(item.label)}><span>{item.icon}</span>{item.label}{item.label === "Mesajlar" && <b>3</b>}</button>)}
        </nav>
        <div className="sidebar-help"><span>?</span><p><strong>Yardıma mı ihtiyacın var?</strong><small>Öğrenci işleri çevrimiçi</small></p></div>
        <button className="logout-btn" onClick={onLogout}>← Güvenli çıkış</button>
      </aside>
      <main className="dashboard-main">
        <header className="dashboard-header">
          <div><span className="eyebrow">{roleMeta[role].label.toLocaleUpperCase("tr-TR")} PANELİ</span><h1>{active === "Genel Bakış" ? roleMeta[role].greeting : active}</h1></div>
          <div className="header-actions"><button className="search-btn" aria-label="Panelde ara">⌕ <span>Ara</span></button><button className="notification-btn" aria-label="Bildirimler">♢<b /></button><button className="avatar-btn"><span>{role === "teacher" ? "BK" : role === "parent" ? "SD" : role === "admin" ? "YA" : "ED"}</span><p><strong>{role === "teacher" ? "Burak Kaya" : role === "parent" ? "Selin Demir" : role === "admin" ? "Yönetim" : "Eylül Demir"}</strong><small>{roleMeta[role].label}</small></p></button></div>
        </header>
        <div className="dashboard-content">{active === "Genel Bakış" ? <DashboardOverview role={role} /> : <GenericPanel item={selected} role={role} />}</div>
      </main>
    </div>
  );
}

export default function Home() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [role, setRole] = useState<Role | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const today = useMemo(() => new Intl.DateTimeFormat("tr-TR", { weekday: "long", day: "numeric", month: "long" }).format(new Date()), []);

  if (role) return <Dashboard role={role} onLogout={() => setRole(null)} />;

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#anasayfa"><span className="brand-mark">P</span><span>PUSULA<small>AKADEMİ</small></span></a>
        <nav className={menuOpen ? "open" : ""} aria-label="Ana menü"><a href="#hakkimizda" onClick={() => setMenuOpen(false)}>Hakkımızda</a><a href="#basari" onClick={() => setMenuOpen(false)}>Başarılar</a><a href="#duyurular" onClick={() => setMenuOpen(false)}>Duyurular</a><a href="#iletisim" onClick={() => setMenuOpen(false)}>İletişim</a></nav>
        <button className="header-login" onClick={() => setLoginOpen(true)}>Giriş yap <span>→</span></button>
        <button className="menu-toggle" onClick={() => setMenuOpen((value) => !value)} aria-label="Menüyü aç veya kapat">{menuOpen ? "×" : "☰"}</button>
      </header>

      <main>
        <section className="hero" id="anasayfa">
          <div className="hero-grid-lines" />
          <div className="hero-copy">
            <div className="live-pill"><span /> YKS yolculuğunda tek merkez</div>
            <h1>Hedefin büyük.<br /><em>Planın sana özel.</em></h1>
            <p>Pusula Akademi; ders programını, deneme analizini, çalışma saatlerini ve öğretmen desteğini tek bir akıllı panelde buluşturur.</p>
            <div className="hero-actions"><button className="primary-btn lime" onClick={() => setLoginOpen(true)}>Özel kodla giriş yap <span>→</span></button><a href="#hakkimizda">Nasıl çalışır? <span>↓</span></a></div>
            <div className="hero-trust"><div className="avatar-stack"><span>ED</span><span>DA</span><span>MA</span><span>+</span></div><p><strong>486 öğrenci</strong><small>hedefine bizimle ilerliyor</small></p></div>
          </div>
          <div className="hero-tools"><Countdown /><Pomodoro /></div>
          <div className="hero-foot"><span>{today}</span><span>İstanbul · 24°C</span><span>Rehberlik birimi 20:00’ye kadar açık</span></div>
        </section>

        <section className="ranking-section" id="basari">
          <div className="section-heading"><div><span className="eyebrow">HAFTANIN YILDIZLARI</span><h2>Çaba görünür olunca<br />başarı bulaşıcı olur.</h2></div><div className="exam-chip"><span>3D Türkiye Geneli TYT</span><strong>12 Temmuz 2026</strong></div></div>
          <div className="ranking-grid">{rankings.map((student) => <article key={student.rank} className={`ranking-card ${student.tone}`}><div className="rank-top"><span className="rank-no">0{student.rank}</span><span className="rank-badge">{student.rank === 1 ? "HAFTANIN LİDERİ" : student.rank === 2 ? "ÇOK YAKIN" : "GÜÇLÜ YÜKSELİŞ"}</span></div><div><div className="student-avatar">{student.name.split(" ").map((part) => part[0]).join("")}</div><p><strong>{student.name}</strong><small>{student.className}</small></p></div><div className="net-value"><strong>{student.net}</strong><span>TOPLAM NET</span></div><div className="rank-progress"><span style={{ width: `${100 - student.rank * 9}%` }} /></div></article>)}</div>
          <p className="ranking-note">Sıralama, son kurum denemesindeki toplam nete göre hazırlanmıştır. Sonuçlar öğrenci izinleriyle paylaşılır.</p>
        </section>

        <section className="about-section" id="hakkimizda">
          <div className="about-statement"><span className="eyebrow light">BİZİM YAKLAŞIMIMIZ</span><h2>Herkese aynı reçeteyi değil,<br /><em>her öğrenciye kendi rotasını</em> veriyoruz.</h2><p>Uzman öğretmen kadromuz, düzenli ölçme ve birebir rehberlikle öğrencinin bugünkü seviyesinden hedeflediği bölüme uzanan uygulanabilir bir sistem kurar.</p><button className="outline-btn">Pusula’yı tanı <span>↗</span></button></div>
          <div className="stats-panel"><div><strong>12</strong><span>yıllık<br />deneyim</span></div><div><strong>%87</strong><span>hedef bölüme<br />yerleşme oranı</span></div><div><strong>34</strong><span>uzman<br />öğretmen</span></div><div><strong>18K+</strong><span>çözümlenen<br />soru / hafta</span></div></div>
        </section>

        <section className="news-section" id="duyurular">
          <div className="section-heading compact-heading"><div><span className="eyebrow">GÜNCEL AKIŞ</span><h2>Duyurular & yaklaşan sınavlar</h2></div><button className="text-btn">Tüm takvimi gör →</button></div>
          <div className="news-grid">
            <div className="announcements"><article className="featured-news"><span className="news-tag coral">ÖNEMLİ</span><time>15 TEM</time><h3>Yaz kampı ders programı yayınlandı.</h3><p>Yeni dönem programınızı öğrenci panelinden kontrol edebilirsiniz.</p><button>Detayı gör ↗</button></article><article><span className="news-tag">REHBERLİK</span><time>13 TEM</time><h3>Tercih ve hedef belirleme görüşmeleri başladı.</h3><button>Detayı gör ↗</button></article></div>
            <div className="exam-list"><div className="exam-list-head"><span>YAKLAŞAN SINAVLAR</span><small>Tüm sınıflar</small></div><div><time><strong>19</strong><span>TEM</span></time><p><strong>Limit TYT Denemesi</strong><small>10:00 · Tüm 12. sınıflar</small></p><span className="days-chip">3 gün</span></div><div><time><strong>26</strong><span>TEM</span></time><p><strong>Orijinal AYT Denemesi</strong><small>10:00 · Sayısal gruplar</small></p><span className="days-chip">10 gün</span></div><div><time><strong>02</strong><span>AĞU</span></time><p><strong>Paraf TYT Türkiye Geneli</strong><small>09:45 · Tüm gruplar</small></p><span className="days-chip">17 gün</span></div></div>
          </div>
        </section>

        <section className="portal-section">
          <div><span className="eyebrow light">TEK SİSTEM · DÖRT DENEYİM</span><h2>Herkes için doğru bilgi,<br />tam zamanında.</h2><p>Öğrenci, öğretmen, veli ve yönetim; ihtiyaç duyduğu araçlara kendi rolüne özel panelden ulaşır.</p></div>
          <div className="portal-roles">{(["student", "teacher", "parent", "admin"] as Role[]).map((item, index) => <button key={item} onClick={() => setLoginOpen(true)}><span>0{index + 1}</span><div><strong>{roleMeta[item].label} Paneli</strong><small>{item === "student" ? "Program · Deneme · Ödev · Etüt" : item === "teacher" ? "Yoklama · Not · Rapor · Materyal" : item === "parent" ? "Gelişim · Devamsızlık · Aidat" : "Kayıt · Planlama · Finans · Rapor"}</small></div><b>→</b></button>)}</div>
        </section>
      </main>

      <footer id="iletisim"><div className="footer-main"><div><a className="brand footer-brand" href="#anasayfa"><span className="brand-mark">P</span><span>PUSULA<small>AKADEMİ</small></span></a><p>Hedefine giden yolu birlikte planlıyoruz.</p></div><div><span>İLETİŞİM</span><a href="tel:+902122220026">+90 (212) 222 00 26</a><a href="mailto:merhaba@pusulaakademi.com">merhaba@pusulaakademi.com</a><p>Atatürk Mah. Başarı Cad. No: 24<br />Kadıköy / İstanbul</p></div><div><span>ÇALIŞMA SAATLERİ</span><p>Hafta içi · 08:00–21:00<br />Hafta sonu · 09:00–19:00</p><button className="outline-btn light" onClick={() => setLoginOpen(true)}>Panele giriş yap →</button></div></div><div className="footer-bottom"><span>© 2026 Pusula Akademi</span><span>KVKK · Gizlilik · Kullanım Koşulları</span><span>YKS için, birlikte.</span></div></footer>
      {loginOpen && <LoginModal onClose={() => setLoginOpen(false)} onLogin={(nextRole) => { setRole(nextRole); setLoginOpen(false); }} />}
    </div>
  );
}
