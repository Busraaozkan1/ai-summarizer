import { useState, useRef, useCallback } from 'react';
import Head from 'next/head';

const styles = {
  page: {
    minHeight: '100vh',
    background: '#0e0e0f',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '0 1rem 4rem',
  },
  nav: {
    width: '100%',
    maxWidth: 760,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '1.75rem 0 3rem',
    borderBottom: '0.5px solid rgba(255,255,255,0.06)',
    marginBottom: '3rem',
  },
  logo: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 18,
    fontWeight: 700,
    color: '#f0ede8',
    letterSpacing: '-0.02em',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  logoDot: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    background: '#e8c97a',
    display: 'inline-block',
  },
  navTag: {
    fontSize: 11,
    color: '#8a8680',
    border: '0.5px solid rgba(255,255,255,0.1)',
    padding: '4px 10px',
    borderRadius: 20,
    fontFamily: 'DM Sans, sans-serif',
    letterSpacing: '0.04em',
  },
  hero: {
    width: '100%',
    maxWidth: 760,
    marginBottom: '2.5rem',
  },
  heroTitle: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 'clamp(2rem, 5vw, 3.2rem)',
    fontWeight: 700,
    color: '#f0ede8',
    lineHeight: 1.1,
    letterSpacing: '-0.03em',
    marginBottom: '0.75rem',
  },
  heroAccent: { color: '#e8c97a' },
  heroSub: {
    color: '#8a8680',
    fontSize: 15,
    fontWeight: 300,
    maxWidth: 480,
  },
  card: {
    width: '100%',
    maxWidth: 760,
    background: '#161618',
    border: '0.5px solid rgba(255,255,255,0.08)',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: '1rem',
  },
  tabs: {
    display: 'flex',
    borderBottom: '0.5px solid rgba(255,255,255,0.08)',
  },
  tab: (active) => ({
    flex: 1,
    padding: '14px 12px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: active ? '#f0ede8' : '#4a4845',
    fontFamily: 'Syne, sans-serif',
    fontSize: 13,
    fontWeight: active ? 600 : 400,
    borderBottom: active ? '2px solid #e8c97a' : '2px solid transparent',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  }),
  panelBody: { padding: '1.5rem' },
  dropZone: (dragging) => ({
    border: `0.5px dashed ${dragging ? '#e8c97a' : 'rgba(255,255,255,0.15)'}`,
    borderRadius: 10,
    padding: '2.5rem 1.5rem',
    textAlign: 'center',
    cursor: 'pointer',
    background: dragging ? 'rgba(232,201,122,0.05)' : 'rgba(255,255,255,0.02)',
    transition: 'all 0.2s',
  }),
  dropIcon: { fontSize: 32, marginBottom: 10, display: 'block', color: '#4a4845' },
  dropTitle: { color: '#8a8680', fontSize: 14, marginBottom: 4 },
  dropHint: { color: '#4a4845', fontSize: 12 },
  filePreview: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '10px 14px',
    background: 'rgba(232,201,122,0.06)',
    border: '0.5px solid rgba(232,201,122,0.2)',
    borderRadius: 8,
    marginTop: 10,
  },
  fileName: { flex: 1, fontSize: 13, color: '#f0ede8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  badge: {
    fontSize: 11,
    padding: '3px 9px',
    borderRadius: 20,
    background: 'rgba(111,207,151,0.1)',
    color: '#6fcf97',
    fontWeight: 500,
  },
  removeBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#4a4845',
    fontSize: 18,
    lineHeight: 1,
    padding: 2,
  },
  imgPreview: {
    marginTop: 10,
    borderRadius: 8,
    overflow: 'hidden',
    border: '0.5px solid rgba(255,255,255,0.08)',
    maxHeight: 220,
  },
  ytWrap: { display: 'flex', gap: 8 },
  ytInput: {
    flex: 1,
    background: '#1e1e21',
    border: '0.5px solid rgba(255,255,255,0.1)',
    borderRadius: 8,
    color: '#f0ede8',
    padding: '10px 14px',
    fontSize: 14,
    outline: 'none',
  },
  ytThumb: {
    marginTop: 12,
    borderRadius: 8,
    overflow: 'hidden',
    border: '0.5px solid rgba(255,255,255,0.08)',
  },
  ytInfo: {
    padding: '8px 12px',
    background: '#1e1e21',
    fontSize: 13,
    color: '#8a8680',
  },
  divider: { height: '0.5px', background: 'rgba(255,255,255,0.06)', margin: '1.25rem 0' },
  label: { fontSize: 12, color: '#4a4845', marginBottom: 7, letterSpacing: '0.06em', fontFamily: 'Syne, sans-serif', textTransform: 'uppercase' },
  textarea: {
    width: '100%',
    background: '#1e1e21',
    border: '0.5px solid rgba(255,255,255,0.08)',
    borderRadius: 8,
    color: '#f0ede8',
    padding: '10px 14px',
    fontSize: 14,
    resize: 'vertical',
    minHeight: 72,
    outline: 'none',
    fontFamily: 'DM Sans, sans-serif',
    lineHeight: 1.6,
  },
  actionRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    marginTop: '1.25rem',
  },
  select: {
    background: '#1e1e21',
    border: '0.5px solid rgba(255,255,255,0.08)',
    borderRadius: 8,
    color: '#8a8680',
    padding: '8px 12px',
    fontSize: 13,
    cursor: 'pointer',
    outline: 'none',
  },
  clearBtn: {
    background: 'none',
    border: 'none',
    color: '#4a4845',
    cursor: 'pointer',
    fontSize: 13,
  },
  submitBtn: (disabled) => ({
    marginLeft: 'auto',
    padding: '10px 22px',
    borderRadius: 8,
    background: disabled ? 'rgba(232,201,122,0.2)' : '#e8c97a',
    color: disabled ? '#8a8680' : '#0e0e0f',
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontFamily: 'Syne, sans-serif',
    fontWeight: 700,
    fontSize: 14,
    display: 'flex',
    alignItems: 'center',
    gap: 7,
  }),
  resultCard: {
    width: '100%',
    maxWidth: 760,
    background: '#161618',
    border: '0.5px solid rgba(255,255,255,0.08)',
    borderRadius: 16,
    overflow: 'hidden',
    marginTop: '0.5rem',
  },
  resultHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '12px 16px',
    background: '#1e1e21',
    borderBottom: '0.5px solid rgba(255,255,255,0.06)',
    fontSize: 13,
    color: '#8a8680',
    fontFamily: 'Syne, sans-serif',
  },
  resultBody: {
    padding: '1.25rem 1.5rem',
    fontSize: 15,
    lineHeight: 1.8,
    color: '#d8d4ce',
    whiteSpace: 'pre-wrap',
    fontWeight: 300,
  },
  resultFooter: {
    display: 'flex',
    justifyContent: 'flex-end',
    padding: '10px 16px',
    borderTop: '0.5px solid rgba(255,255,255,0.06)',
  },
  copyBtn: {
    background: 'rgba(255,255,255,0.04)',
    border: '0.5px solid rgba(255,255,255,0.1)',
    borderRadius: 6,
    color: '#8a8680',
    cursor: 'pointer',
    fontSize: 12,
    padding: '5px 12px',
    display: 'flex',
    alignItems: 'center',
    gap: 5,
  },
  errorMsg: { color: '#eb5757', fontSize: 13, marginTop: 10 },
  spinner: {
    display: 'inline-block',
    width: 13,
    height: 13,
    border: '2px solid rgba(14,14,15,0.3)',
    borderTopColor: '#0e0e0f',
    borderRadius: '50%',
    animation: 'spin 0.7s linear infinite',
  },
};

const TABS = [
  { id: 'pdf', label: 'PDF', icon: '📄' },
  { id: 'image', label: 'Görsel', icon: '🖼️' },
  { id: 'youtube', label: 'YouTube', icon: '▶️' },
];

function extractYtId(url) {
  const patterns = [
    /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m) return m[1];
  }
  return null;
}

export default function Home() {
  const [tab, setTab] = useState('pdf');
  const [pdf, setPdf] = useState(null);
  const [img, setImg] = useState(null);
  const [ytUrl, setYtUrl] = useState('');
  const [ytId, setYtId] = useState(null);
  const [prompt, setPrompt] = useState('');
  const [lang, setLang] = useState('tr');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [copied, setCopied] = useState(false);

  const pdfRef = useRef();
  const imgRef = useRef();

  const isReady = (tab === 'pdf' && pdf) || (tab === 'image' && img) || (tab === 'youtube' && ytId);

  const readFile = (file) => new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result.split(',')[1]);
    r.onerror = rej;
    r.readAsDataURL(file);
  });

  const handlePdf = async (file) => {
    if (!file || file.type !== 'application/pdf') return;
    const base64 = await readFile(file);
    setPdf({ name: file.name, base64 });
  };

  const handleImg = async (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const base64 = await readFile(file);
    const url = URL.createObjectURL(file);
    setImg({ name: file.name, base64, mediaType: file.type, url });
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (!file) return;
    if (tab === 'pdf') handlePdf(file);
    else if (tab === 'image') handleImg(file);
  }, [tab]);

  const handleYt = (val) => {
    setYtUrl(val);
    setYtId(extractYtId(val));
  };

  const clearAll = () => {
    setPdf(null); setImg(null); setYtUrl(''); setYtId(null);
    setPrompt(''); setResult(null); setError(null);
  };

  const summarize = async () => {
    setLoading(true); setError(null); setResult(null);
    try {
      let body = { type: tab, prompt, lang };
      if (tab === 'pdf') body = { ...body, data: pdf.base64 };
      else if (tab === 'image') body = { ...body, data: img.base64, mediaType: img.mediaType };
      else body = { ...body, youtubeUrl: ytUrl, videoId: ytId };

      const res = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResult(data.summary);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const copyResult = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tabLabel = tab === 'pdf' ? 'PDF özeti' : tab === 'image' ? 'Görsel analizi' : 'YouTube analizi';

  return (
    <>
      <Head>
        <title>AI Özetleyici</title>
        <meta name="description" content="PDF, görsel ve YouTube içeriklerini Claude AI ile özetle" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>✦</text></svg>" />
      </Head>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
        .fade-up { animation: fadeUp 0.4s ease both; }
        input:focus, textarea:focus, select:focus { border-color: rgba(232,201,122,0.4) !important; }
        button:hover { opacity: 0.85; }
      `}</style>

      <main style={styles.page}>
        <nav style={styles.nav}>
          <div style={styles.logo}>
            <span style={styles.logoDot} />
            ÖzetAI
          </div>
          <span style={styles.navTag}>Claude Sonnet 4 · Powered by Anthropic</span>
        </nav>

        <div style={styles.hero} className="fade-up">
          <h1 style={styles.heroTitle}>
            İçeriği yükle,<br />
            <span style={styles.heroAccent}>AI anlasın.</span>
          </h1>
          <p style={styles.heroSub}>PDF belgeleri, görseller ve YouTube videoları için anında yapay zeka özeti.</p>
        </div>

        <div style={styles.card} className="fade-up">
          <div style={styles.tabs}>
            {TABS.map(t => (
              <button key={t.id} style={styles.tab(tab === t.id)} onClick={() => { setTab(t.id); setResult(null); setError(null); }}>
                <span>{t.icon}</span> {t.label}
              </button>
            ))}
          </div>

          <div style={styles.panelBody}>
            {/* PDF */}
            {tab === 'pdf' && (
              <>
                <div
                  style={styles.dropZone(dragging)}
                  onClick={() => pdfRef.current.click()}
                  onDragOver={e => { e.preventDefault(); setDragging(true); }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={handleDrop}
                >
                  <span style={styles.dropIcon}>📄</span>
                  <p style={styles.dropTitle}>PDF dosyasını buraya sürükle veya tıkla</p>
                  <span style={styles.dropHint}>Maksimum 10 MB</span>
                </div>
                <input ref={pdfRef} type="file" accept=".pdf" style={{ display: 'none' }} onChange={e => handlePdf(e.target.files[0])} />
                {pdf && (
                  <div style={styles.filePreview}>
                    <span>📄</span>
                    <span style={styles.fileName}>{pdf.name}</span>
                    <span style={styles.badge}>✓ Hazır</span>
                    <button style={styles.removeBtn} onClick={() => setPdf(null)}>×</button>
                  </div>
                )}
              </>
            )}

            {/* Image */}
            {tab === 'image' && (
              <>
                <div
                  style={styles.dropZone(dragging)}
                  onClick={() => imgRef.current.click()}
                  onDragOver={e => { e.preventDefault(); setDragging(true); }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={handleDrop}
                >
                  <span style={styles.dropIcon}>🖼️</span>
                  <p style={styles.dropTitle}>Görsel dosyasını buraya sürükle veya tıkla</p>
                  <span style={styles.dropHint}>JPG, PNG, WEBP — Maksimum 5 MB</span>
                </div>
                <input ref={imgRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={e => handleImg(e.target.files[0])} />
                {img && (
                  <>
                    <div style={styles.imgPreview}>
                      <img src={img.url} alt="Önizleme" style={{ width: '100%', objectFit: 'cover', display: 'block' }} />
                    </div>
                    <div style={{ ...styles.filePreview, marginTop: 8 }}>
                      <span>🖼️</span>
                      <span style={styles.fileName}>{img.name}</span>
                      <span style={styles.badge}>✓ Hazır</span>
                      <button style={styles.removeBtn} onClick={() => setImg(null)}>×</button>
                    </div>
                  </>
                )}
              </>
            )}

            {/* YouTube */}
            {tab === 'youtube' && (
              <>
                <div style={styles.ytWrap}>
                  <input
                    type="text"
                    style={styles.ytInput}
                    placeholder="https://www.youtube.com/watch?v=..."
                    value={ytUrl}
                    onChange={e => handleYt(e.target.value)}
                  />
                  {ytUrl && <button style={{ ...styles.removeBtn, border: '0.5px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: '8px 12px' }} onClick={() => { setYtUrl(''); setYtId(null); }}>×</button>}
                </div>
                {ytId && (
                  <div style={styles.ytThumb}>
                    <img src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`} alt="YouTube thumbnail" style={{ width: '100%', display: 'block' }} />
                    <div style={styles.ytInfo}>▶️ Video tanındı — Claude AI içeriği analiz edecek</div>
                  </div>
                )}
                {ytUrl && !ytId && ytUrl.length > 10 && (
                  <p style={styles.errorMsg}>Geçerli bir YouTube linki giriniz</p>
                )}
              </>
            )}

            <div style={styles.divider} />

            <div>
              <p style={styles.label}>Özel İstek</p>
              <textarea
                style={styles.textarea}
                placeholder="Örn: Madde madde özetle, teknik terimleri açıkla, en önemli 5 noktayı çıkar..."
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
              />
            </div>

            <div style={styles.actionRow}>
              <select style={styles.select} value={lang} onChange={e => setLang(e.target.value)}>
                <option value="tr">🇹🇷 Türkçe</option>
                <option value="en">🇬🇧 English</option>
              </select>
              <button style={styles.clearBtn} onClick={clearAll}>Temizle</button>
              <button style={styles.submitBtn(!isReady || loading)} disabled={!isReady || loading} onClick={summarize}>
                {loading ? <span style={styles.spinner} /> : '✦'}
                {loading ? 'Özetleniyor...' : 'Özetle'}
              </button>
            </div>

            {error && <p style={styles.errorMsg}>⚠ {error}</p>}
          </div>
        </div>

        {result && (
          <div style={styles.resultCard} className="fade-up">
            <div style={styles.resultHeader}>
              <span>✦</span>
              {tabLabel}
              <span style={{ ...styles.badge, marginLeft: 'auto' }}>✓ Tamamlandı</span>
            </div>
            <div style={styles.resultBody}>{result}</div>
            <div style={styles.resultFooter}>
              <button style={styles.copyBtn} onClick={copyResult}>
                {copied ? '✓ Kopyalandı' : '⎘ Kopyala'}
              </button>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
