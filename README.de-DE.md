# Local Admin Server Client

[**English**](README.md) | [**简体中文**](README.zh-CN.md) | [**日本語**](README.ja-JP.md) | [**한국어**](README.ko-KR.md) | [**Español**](README.es-ES.md) | [**Français**](README.fr-FR.md) | [**Back to Home**](README.md)

---

## 📋 Projektvorstellung

Dies ist ein modernes Backend-Management-System-Frontend-Projekt basierend auf React + TypeScript + Vite, das umfassende Backend-Funktionsunterstützung für LocalAI Studio bietet, einschließlich Benutzerverwaltung, Werkverwaltung, Punktverwaltung, Aufgabenverwaltung und mehr.

## 🛠️ Technologie-Stack

- **Framework**: React 19 + TypeScript
- **Build-Tool**: Vite
- **UI-Komponentenbibliothek**: Ant Design 6
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM 7
- **HTTP-Client**: Axios
- **Code-Qualität**: ESLint

## ✨ Funktionen

### 🔐 Benutzerauthentifizierungssystem
- Sichere Anmeldung: RSA-OAEP-Passwortverschlüsselung
- Captcha-Schutz: Verhindern von Brute-Force-Angriffen
- Token-Verwaltung: Automatischer Aktualisierungsmechanismus
- Rechteverwaltung: Schutz privater Routen
- Benutzerregistrierung

### 📊 Backend-Management
- **Dashboard**: Datenübersicht
- **Benutzerverwaltung**: Vollständige CRUD-Operationen
- **Werkverwaltung**: Bild-/Videovorschau, Dateidownload
- **Punktverwaltung**: Benutzerpunktverwaltung
- **Aufgabenverwaltung**: Aufgabenstatusverfolgung
- **AI-Modellekonfiguration**: Modellparameterverwaltung
- **Einstellungen**: Systemkonfiguration

### 🎨 UI-Funktionen
- Responsives Design: Anpassung an verschiedene Bildschirmgrößen
- Moderne UI: Basierend auf Ant Design
- Statuszuordnung: Englische Statuscodes zur chinesischen Anzeige
- Intelligentes Abschneiden: Automatisches Abschneiden langer IDs und UUIDs
- Ein-Klick-Kopie: Klicken, um den vollständigen Inhalt zu kopieren

## 📁 Projektstruktur

```
user-admin-server-clint/
├── public/                # Statische Assets
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── api/              # API-bezogen
│   │   ├── axios.ts      # Axios-Instanzkonfiguration
│   │   └── openapi.json  # API-Dokumentation
│   ├── components/       # Gemeinsame Komponenten
│   │   ├── Header.tsx    # Kopfnavigation
│   │   ├── Layout.tsx    # Layoutkomponente
│   │   └── Sidebar.tsx   # Seitenleiste
│   ├── pages/            # Seitenkomponenten
│   │   ├── Dashboard.tsx # Startseite
│   │   ├── Login.tsx     # Anmeldeseite
│   │   ├── Register.tsx  # Registrierungsseite
│   │   ├── Users.tsx     # Benutzerverwaltung
│   │   ├── Works.tsx     # Werkverwaltung
│   │   ├── Points.tsx    # Punktverwaltung
│   │   ├── Tasks.tsx     # Aufgabenverwaltung
│   │   ├── AIModels.tsx  # AI-Modellekonfiguration
│   │   └── Settings.tsx  # Einstellungen
│   ├── routes/           # Routenkonfiguration
│   │   └── index.tsx
│   ├── utils/            # Hilfsfunktionen
│   │   └── passwordEncryptor.ts # Passwortverschlüsselungs-Hilfsprogramm
│   ├── App.tsx           # Wurzelkomponente
│   └── main.tsx          # Eingangsdatei
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 Schnellstart

### Anforderungen
- Node.js >= 18
- pnpm >= 8

### Abhängigkeiten installieren
```bash
pnpm install
```

### Entwicklungsmodus
```bash
pnpm dev
```

### Für die Produktion bauen
```bash
pnpm build
```

### Build-Ergebnis vorschauen
```bash
pnpm preview
```

### Code linten
```bash
pnpm lint
```

## 📡 API-Konfiguration

Das Projekt verwendet `/api` als Basispfad, konfiguriert in `src/api/axios.ts`:

```typescript
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  withCredentials: true,
});
```

Um die Backend-Adresse zu ändern, aktualisieren Sie die `baseURL`-Konfiguration.

## 🔧 Konfiguration

### Vite-Konfiguration
- Entwicklungsserverport: Standard 5173
- Proxy: API-Proxy in `vite.config.ts` konfigurieren

### Umgebungsvariablen
Erstellen Sie Dateien `.env`, `.env.development`, `.env.production`, um Umgebungsvariablen zu konfigurieren.

## 📝 Entwicklungsleitfaden

### Neue Seiten hinzufügen
1. Erstellen Sie eine neue Seitenkomponente in `src/pages/`
2. Fügen Sie Routenkonfiguration in `src/routes/index.tsx` hinzu
3. (Falls erforderlich) Fügen Sie Navigationsmenü in `src/components/Sidebar.tsx` hinzu

### API-Aufrufe tätigen
Verwenden Sie die aus `src/api/axios.ts` exportierte `api`-Instanz für HTTP-Anfragen:

```typescript
import api from '../api/axios';

const response = await api.get('/your-endpoint');
```

## 📄 Lizenz

[MIT License](LICENSE)

## 🤝 Mitwirken

Issues und Pull Requests sind willkommen!

## 📮 Kontakt

Wenn Sie Fragen haben, kontaktieren Sie uns bitte über:
- Ein Issue einreichen
- Eine E-Mail senden

---

## 🌍 Andere Sprachen

- [English](README.md)
- [简体中文](README.zh-CN.md)
- [日本語](README.ja-JP.md)
- [한국어](README.ko-KR.md)
- [Español](README.es-ES.md)
- [Français](README.fr-FR.md)

---

[**Back to Top ↑**](#local-admin-server-client)
