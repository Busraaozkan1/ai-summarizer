# ÖzetAI — AI İçerik Özetleyici

PDF, görsel ve YouTube linklerini Claude AI ile özetleyen Next.js uygulaması.

## Özellikler

- 📄 **PDF özetleme** — Sürükle-bırak ile PDF yükle, Claude okuyup özetlesin
- 🖼️ **Görsel analizi** — Metin içeren görsel, infografik veya ekran görüntüsü yükle
- ▶️ **YouTube analizi** — Video linki gir, AI içeriği analiz etsin
- 🇹🇷 / 🇬🇧 Türkçe ve İngilizce özet seçeneği
- 🔒 API key sunucu tarafında, tarayıcıya asla gönderilmez

## Teknolojiler

- **Next.js 14** — React framework
- **Claude Sonnet 4** — Anthropic AI modeli (claude-sonnet-4-20250514)
- **Vercel** — Deploy platformu

---

## Kurulum (Lokal)

### 1. Depoyu klonla ve bağımlılıkları kur

```bash
git clone <repo-url>
cd ai-summarizer
npm install
```

### 2. API key'i ayarla

`.env.local` dosyasını aç ve kendi Anthropic API key'ini yaz:

```
ANTHROPIC_API_KEY=sk-ant-api03-...
```

> API key almak için: https://console.anthropic.com

### 3. Geliştirme sunucusunu başlat

```bash
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini aç.

---

## Vercel'e Deploy Etme

### Yöntem 1: GitHub üzerinden (Önerilen)

1. Bu projeyi GitHub'a yükle:
   ```bash
   git init
   git add .
   git commit -m "ilk commit"
   git remote add origin https://github.com/KULLANICI_ADI/ai-summarizer.git
   git push -u origin main
   ```

2. https://vercel.com adresine git, GitHub hesabınla giriş yap

3. "New Project" → GitHub reposunu seç → Import

4. **Environment Variables** bölümüne gel:
   - Key: `ANTHROPIC_API_KEY`
   - Value: `sk-ant-api03-...` (kendi key'in)

5. "Deploy" butonuna bas

6. Birkaç dakika sonra `https://ai-summarizer-xxx.vercel.app` linkini alırsın!

### Yöntem 2: Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
# Sorduğunda environment variable ekle:
# ANTHROPIC_API_KEY = sk-ant-api03-...
```

---

## Proje Yapısı

```
ai-summarizer/
├── pages/
│   ├── api/
│   │   └── summarize.js    ← Sunucu tarafı API (API key burada, güvenli)
│   ├── _app.js
│   └── index.js            ← Ana sayfa (arayüz)
├── styles/
│   └── globals.css
├── .env.local              ← API key (git'e commit edilmez!)
├── .gitignore
├── next.config.js
└── package.json
```

## Nasıl Çalışır?

```
Kullanıcı dosya yükler
      ↓
Frontend (index.js) → POST /api/summarize
      ↓
Sunucu (summarize.js) API key'i ekler → Anthropic API
      ↓
Claude analiz eder → Özet döner
      ↓
Kullanıcıya gösterilir
```

API key hiçbir zaman tarayıcıya gönderilmez — güvenli!
