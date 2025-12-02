# X (Twitter) Automation App - Complete Merged PRD

## Unified Product Requirements Document

---

## 1. Executive Summary

**Goal**: Build a production-ready desktop Electron app for X (Twitter) automation with AI-powered self-healing selectors, comprehensive analytics, and sophisticated engagement strategies.

**Timeline**:

- MVP: 3-5 days
- Full Features: 10-15 days
- Production Polish: 15-20 days

**Tech Stack**: Electron, React, TypeScript, shadcn/ui, Patchright, Gemini API, SQLite, Recharts

**Key Differentiators**:

- Self-healing selectors using Gemini AI
- Human-like behavior simulation
- Real-time analytics dashboard
- Separate automation process for stability
- Comprehensive logging system

---

## 2. System Architecture

### 2.1 Three-Process Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    ELECTRON MAIN PROCESS                 │
│  - App Lifecycle Management                              │
│  - Window Management                                     │
│  - IPC Bridge (Renderer ↔ Backend)                      │
│  - Child Process Spawner & Manager                       │
│  - System Notifications                                  │
└─────────────────┬───────────────────────────────────────┘
                  │
         ┌────────┴────────┐
         │                 │
         ▼                 ▼
┌─────────────────┐  ┌──────────────────────────────────────┐
│  RENDERER       │  │    AUTOMATION SERVER                 │
│  PROCESS        │  │    (Node Child Process)              │
│                 │  │                                      │
│  - React UI     │  │  - Express IPC Server                │
│  - shadcn/ui    │  │  - Campaign Controller               │
│  - Dashboard    │  │  - Patchright Browser Manager        │
│  - Analytics    │  │  - Session Manager (Cookies)         │
│  - Log Viewer   │  │  - Action Runner (Tweet/Like/Follow) │
│  - Settings     │  │  - Gemini AI Client                  │
│  - Recharts     │  │  - Selector Healer                   │
│                 │  │  - Human Behavior Simulator          │
│                 │  │  - SQLite Database                   │
│                 │  │  - Winston Logger                    │
│                 │  │  - Network Detector                  │
└─────────────────┘  └──────────────────────────────────────┘
```

**Communication Flow**:

- **Main ↔ Renderer**: Electron IPC (ipcMain/ipcRenderer)
- **Main ↔ Automation Server**: Child process IPC (process.send/on('message'))
- **Log Streaming**: Server → Main → Renderer (real-time WebSocket-like events)
- **Data Flow**: All persistent data via SQLite in automation server

---

## 3. Complete Feature Set

### 3.1 Core Automation Features

#### Session Management

- ✅ Manual Twitter login (browser popup)
- ✅ Cookie-based session persistence
- ✅ Automatic session refresh
- ✅ Multi-session handling
- ✅ Session health monitoring
- ✅ Re-authentication flow

#### Tweet Actions

- ✅ Post tweets with text
- ✅ Post with media (images/videos)
- ✅ Schedule tweets
- ✅ Draft management
- ✅ Tweet templates
- ✅ Character count validation

#### Engagement Actions

- ✅ Like tweets (timeline/hashtag feeds)
- ✅ Reply to tweets (AI-generated)
- ✅ Retweet tweets
- ✅ Quote tweets
- ✅ Probability-based engagement
- ✅ Target filtering (hashtags, keywords)
- ✅ Daily engagement limits

#### Follow/Unfollow Strategy

- ✅ Follow competitor followers
- ✅ Follow from similar accounts
- ✅ Smart filtering (followers, activity, profile pic)
- ✅ Pre-follow engagement (like tweets first)
- ✅ Time-based unfollow (7-day default)
- ✅ Whitelist management
- ✅ Follow-back detection
- ✅ Daily follow/unfollow limits

#### Community Engagement

- ✅ Join/monitor communities
- ✅ Engage in community posts
- ✅ Per-community engagement tracking
- ✅ Frequency controls
- ✅ Community performance metrics

### 3.2 AI-Powered Features

#### Self-Healing Selectors

- ✅ Automatic selector breakage detection
- ✅ HTML context extraction (cheerio)
- ✅ Gemini-powered selector suggestions
- ✅ Multi-candidate testing
- ✅ Confidence scoring
- ✅ Version history tracking
- ✅ Manual approval flow (low confidence)
- ✅ Fallback patterns

#### AI Reply Generation

- ✅ Context-aware replies
- ✅ Tone customization (professional/casual/friendly)
- ✅ Length control
- ✅ Emoji integration
- ✅ Quality filtering
- ✅ Anti-spam detection

#### CAPTCHA Handling

- ✅ Automatic CAPTCHA detection
- ✅ Gemini Vision attempt
- ✅ Screenshot capture
- ✅ Manual solve notification (sound + UI)
- ✅ Automation pause during solve
- ✅ Resume after completion

### 3.3 Human-Like Behavior

#### Typing Simulation

- ✅ Variable typing speed (50-150ms per char)
- ✅ Random thinking pauses
- ✅ Occasional typos + correction (5% rate)
- ✅ Natural cursor movement

#### Scrolling Patterns

- ✅ Smooth scrolling (varying speeds)
- ✅ Random scroll distances
- ✅ Pause at interesting content
- ✅ Reverse scrolling occasionally

#### Action Delays

- ✅ Configurable min/max delays
- ✅ Gaussian distribution randomization
- ✅ Coffee break simulation (1-3 hours)
- ✅ Operating hours enforcement
- ✅ Day-of-week scheduling

#### Mouse Behavior

- ✅ Random mouse movements
- ✅ Hover simulation
- ✅ Natural click patterns

### 3.4 Network Resilience

- ✅ Connection speed detection
- ✅ Adaptive timeout adjustment
- ✅ Exponential backoff retry
- ✅ Offline detection
- ✅ Queue actions during downtime
- ✅ Auto-resume on reconnection
- ✅ Configurable max retries

### 3.5 Analytics & Tracking

#### Real-Time Metrics

- ✅ Current follower/following count
- ✅ Today's tweets/likes/replies/retweets
- ✅ Today's follows/unfollows
- ✅ Engagement rate calculation
- ✅ Last action timestamp
- ✅ Automation status indicator

#### Historical Analytics

- ✅ Follower growth over time (line chart)
- ✅ Daily engagement breakdown (bar chart)
- ✅ Engagement distribution (pie chart)
- ✅ Follow-back rate tracking
- ✅ Top performing tweets
- ✅ Community engagement stats
- ✅ Heatmap calendar view
- ✅ CSV/JSON export

---

## 4. Complete Database Schema (SQLite)

```sql
-- User accounts (for multi-account support)
CREATE TABLE accounts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  cookie_path TEXT,
  is_active INTEGER DEFAULT 1,
  last_login_at DATETIME,
  status TEXT CHECK(status IN ('active', 'expired', 'error')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Campaigns configuration
CREATE TABLE campaigns (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  account_id INTEGER,
  name TEXT NOT NULL,
  config_json TEXT, -- Full campaign settings as JSON
  status TEXT CHECK(status IN ('running', 'paused', 'stopped')) DEFAULT 'stopped',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(account_id) REFERENCES accounts(id)
);

-- Selectors storage (for self-healing)
CREATE TABLE selectors (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  action_type TEXT UNIQUE NOT NULL, -- 'tweet_input', 'tweet_button', 'like_button', etc.
  css_selector TEXT NOT NULL,
  html_context TEXT, -- Surrounding HTML for reference
  last_verified_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  confidence REAL DEFAULT 1.0,
  fail_count INTEGER DEFAULT 0,
  history_json TEXT, -- Array of previous selectors
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Selector healing history
CREATE TABLE selector_heals (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  selector_id INTEGER,
  old_selector TEXT,
  new_selector TEXT,
  gemini_prompt TEXT,
  gemini_response_json TEXT,
  success INTEGER DEFAULT 0,
  confidence REAL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(selector_id) REFERENCES selectors(id)
);

-- Followed users tracking
CREATE TABLE followed_users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL,
  user_id TEXT,
  followed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  unfollowed_at DATETIME,
  is_whitelisted INTEGER DEFAULT 0,
  source TEXT, -- 'competitor', 'similar', 'community', 'manual'
  follow_back INTEGER DEFAULT 0,
  engagement_score INTEGER DEFAULT 0,
  UNIQUE(username)
);

-- Engagement history
CREATE TABLE engagements (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  campaign_id INTEGER,
  type TEXT NOT NULL, -- 'like', 'reply', 'retweet', 'quote'
  tweet_id TEXT,
  tweet_author TEXT,
  content TEXT,
  ai_generated INTEGER DEFAULT 0,
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
  success INTEGER DEFAULT 1,
  FOREIGN KEY(campaign_id) REFERENCES campaigns(id)
);

-- Posted tweets
CREATE TABLE tweets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  campaign_id INTEGER,
  content TEXT NOT NULL,
  media_urls TEXT, -- JSON array
  tweet_id TEXT,
  posted_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  likes INTEGER DEFAULT 0,
  retweets INTEGER DEFAULT 0,
  replies INTEGER DEFAULT 0,
  impressions INTEGER DEFAULT 0,
  FOREIGN KEY(campaign_id) REFERENCES campaigns(id)
);

-- Communities
CREATE TABLE communities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  url TEXT UNIQUE NOT NULL,
  is_active INTEGER DEFAULT 1,
  last_engaged DATETIME,
  engagement_count INTEGER DEFAULT 0
);

-- Action logs (detailed activity log)
CREATE TABLE actions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  campaign_id INTEGER,
  action_type TEXT, -- 'tweet', 'like', 'follow', 'unfollow', 'reply'
  status TEXT CHECK(status IN ('success', 'failed', 'skipped')),
  details_json TEXT,
  error_message TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(campaign_id) REFERENCES campaigns(id)
);

-- System logs (UI display)
CREATE TABLE logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  level TEXT CHECK(level IN ('debug', 'info', 'warn', 'error', 'success')) NOT NULL,
  source TEXT, -- 'campaign', 'browser', 'ai', 'system', 'automation'
  category TEXT, -- 'follow', 'engage', 'tweet', 'network', etc.
  message TEXT NOT NULL,
  details_json TEXT,
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Analytics snapshots (daily aggregates)
CREATE TABLE analytics (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  account_id INTEGER,
  date DATE UNIQUE NOT NULL,
  followers_count INTEGER,
  following_count INTEGER,
  tweets_posted INTEGER DEFAULT 0,
  likes_given INTEGER DEFAULT 0,
  replies_given INTEGER DEFAULT 0,
  retweets_given INTEGER DEFAULT 0,
  follows_done INTEGER DEFAULT 0,
  unfollows_done INTEGER DEFAULT 0,
  engagement_received INTEGER DEFAULT 0,
  FOREIGN KEY(account_id) REFERENCES accounts(id)
);

-- Configuration storage
CREATE TABLE config (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_logs_timestamp ON logs(timestamp DESC);
CREATE INDEX idx_logs_level ON logs(level);
CREATE INDEX idx_engagements_campaign ON engagements(campaign_id);
CREATE INDEX idx_followed_users_unfollowed ON followed_users(unfollowed_at);
CREATE INDEX idx_analytics_date ON analytics(date DESC);
CREATE INDEX idx_actions_campaign ON actions(campaign_id);
```

---

## 5. Complete UI Design

### 5.1 Dashboard Page (/)

**Purpose**: Real-time overview and quick controls

**Layout**:

```
┌────────────────────────────────────────────────────────┐
│  [Twitter Automation App]          [@username] [⚙️]   │
├────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐  │
│  │ Followers    │ │ Following    │ │ Today Tweets │  │
│  │   1,234  ↑5% │ │   856   ↓2%  │ │      3       │  │
│  └──────────────┘ └──────────────┘ └──────────────┘  │
│                                                         │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐  │
│  │ Engagement   │ │ Today Likes  │ │ Automation   │  │
│  │   Rate 4.2%  │ │     47       │ │ ● RUNNING    │  │
│  └──────────────┘ └──────────────┘ └──────────────┘  │
│                                                         │
│  Quick Actions:                                        │
│  [▶️ Start] [⏸️ Pause] [⏹️ Stop]  [📝 Post Tweet]    │
│                                                         │
│  ┌─ Follower Growth (Last 30 Days) ────────────────┐ │
│  │                                                   │ │
│  │    [Line Chart: Followers over time]             │ │
│  │                                                   │ │
│  └───────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─ Recent Activity ─────────────────────────────────┐ │
│  │ 🟢 10:23 AM - Liked tweet by @user1               │ │
│  │ 🟢 10:21 AM - Followed @user2                     │ │
│  │ 🟡 10:18 AM - AI reply posted to @user3           │ │
│  │ 🔵 10:15 AM - Scrolling feed...                   │ │
│  │ 🟢 10:12 AM - Retweeted @user4                    │ │
│  └───────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────┘
```

**Components**:

- Metric cards with trend indicators (↑/↓ percentage)
- Real-time status badge (Running/Paused/Stopped)
- Control buttons (Start/Stop/Pause)
- Quick tweet compose modal
- Follower growth line chart (Recharts)
- Activity timeline (scrollable, last 50 actions)
- Current action indicator (animated)

---

### 5.2 Analytics Page (/analytics)

**Purpose**: Historical data and insights

**Layout**:

```
┌────────────────────────────────────────────────────────┐
│  Analytics                    [Date Range: Last 30d ▼]│
├────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─ Follower/Following Trend ────────────────────────┐ │
│  │  [Dual-axis Line Chart]                           │ │
│  │  - Followers (blue line)                          │ │
│  │  - Following (green line)                         │ │
│  └───────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─ Daily Engagement Breakdown ──────────────────────┐ │
│  │  [Stacked Bar Chart]                              │ │
│  │  - Likes (blue bars)                              │ │
│  │  - Replies (green bars)                           │ │
│  │  - Retweets (orange bars)                         │ │
│  └───────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─────────────────────┐  ┌───────────────────────────┐│
│  │ Engagement Dist.    │  │ Top Performing Tweets     ││
│  │ [Pie Chart]         │  │ 1. "Day 5 of..." 234❤️   ││
│  │ - Likes 65%         │  │ 2. "New project..." 189❤️ ││
│  │ - Replies 20%       │  │ 3. "Just shipped..." 156❤️││
│  │ - Retweets 15%      │  │ [View Full Report]        ││
│  └─────────────────────┘  └───────────────────────────┘│
│                                                         │
│  ┌─ Community Engagement ─────────────────────────────┐│
│  │  Community A: 45 interactions                     ││
│  │  Community B: 32 interactions                     ││
│  │  Community C: 18 interactions                     ││
│  └───────────────────────────────────────────────────┘│
│                                                         │
│  [📊 Export CSV] [📄 Export JSON]                      │
└────────────────────────────────────────────────────────┘
```

**Components**:

- Date range picker (today/7d/30d/90d/custom)
- Multiple chart types (Recharts):
  - Line chart: Follower growth
  - Bar chart: Daily engagement
  - Pie chart: Engagement distribution
  - Heatmap calendar: Activity density
- Top tweets table (sortable)
- Follow-back rate card
- Community stats breakdown
- Export buttons (CSV, JSON)

---

### 5.3 Logs Page (/logs)

**Purpose**: Console-style activity viewer

**Layout**:

```
┌────────────────────────────────────────────────────────┐
│  Logs                       [Auto-scroll ✓] [Clear]   │
├────────────────────────────────────────────────────────┤
│  Filters: [All ▼] [All Sources ▼] [Search...]         │
├────────────────────────────────────────────────────────┤
│  Timestamp      Level  Source      Message             │
│  ────────────────────────────────────────────────────  │
│  10:23:45  🟢 INFO   campaign     Started engagement  │
│  10:23:47  🟢 INFO   browser      Navigated to feed   │
│  10:23:52  🟢 SUCCESS engage      Liked tweet by @u1  │
│  10:24:01  🟡 WARN   network      Slow response (3.2s)│
│  10:24:15  🟢 INFO   ai           Generated reply     │
│  10:24:18  🟢 SUCCESS engage      Posted reply        │
│  10:25:03  🔴 ERROR  selector     Button not found    │
│  10:25:04  🟡 WARN   ai           Healing selector... │
│  10:25:09  🟢 SUCCESS ai           New selector found │
│  10:25:10  🟢 INFO   automation   Resumed campaign    │
│  [Virtual scrolling - 10,000+ rows]                   │
├────────────────────────────────────────────────────────┤
│  Showing 1,234 of 5,678 logs                          │
│  [📥 Export Logs]                                      │
└────────────────────────────────────────────────────────┘
```

**Features**:

- **Virtual scrolling** (react-window for 10,000+ logs)
- **Color-coded levels**:
  - 🔴 ERROR (red)
  - 🟡 WARN (yellow)
  - 🟢 SUCCESS (green)
  - 🔵 INFO (blue)
  - ⚪ DEBUG (gray)
- **Filters**:
  - Level dropdown (multi-select)
  - Source dropdown (campaign/browser/ai/system)
  - Search input (fuzzy search)

  - Date range picker
  - Category filter

- **Expandable rows**: Click to see JSON details
- **Auto-scroll toggle**: Follow new logs
- **Export**: CSV/JSON download
- **Real-time streaming**: New logs appear instantly

---

### 5.4 Campaigns Page (/campaigns)

**Purpose**: Configure automation campaigns

**Layout**:

```
┌────────────────────────────────────────────────────────┐
│  Campaigns                      [+ New Campaign]       │
├────────────────────────────────────────────────────────┤
│  Campaign: "100 Days Challenge"           [✏️ Edit]    │
│                                                         │
│  📝 Tweet Settings                                      │
│  ├─ Daily tweets: [3] per day                         │
│  ├─ Operating hours: [09:00] to [21:00]               │
│  └─ Templates: ["Day X of #100DaysOfBuilding..."]     │
│                                                         │
│  💬 Engagement Settings                                 │
│  ├─ Target hashtags: [#100DaysOfCode, #buildinpublic] │
│  ├─ Competitor accounts: [@competitor1, @competitor2] │
│  ├─ Similar accounts: [@similar1, @similar2]          │
│  ├─ Probabilities:                                     │
│  │   └─ Like: [70%] Reply: [20%] Retweet: [10%]      │
│  └─ Daily limits: Likes [100] Replies [20] RT [10]    │
│                                                         │
│  👥 Follow/Unfollow Settings                            │
│  ├─ Follow sources: ☑️ Competitors ☑️ Similar          │
│  ├─ Filters:                                           │
│  │   ├─ Min followers: [100]  Max: [10000]            │
│  │   ├─ ☑️ Must have profile picture                   │
│  │   └─ ☑️ Tweeted in last [30] days                   │
│  ├─ Unfollow after: [7] days                          │
│  ├─ Whitelist: [@important1, @important2]             │
│  └─ Daily limits: Follows [30] Unfollows [20]         │
│                                                         │
│  🏘️ Communities                                         │
│  ├─ [Community A] ☑️ Active  Engage: Every [2] hours   │
│  ├─ [Community B] ☑️ Active  Engage: Every [4] hours   │
│  └─ [+ Add Community]                                  │
│                                                         │
│  ⏰ Schedule                                            │
│  ├─ Days: ☑️ M ☑️ T ☑️ W ☑️ T ☑️ F ☐ S ☐ S            │
│  ├─ Coffee breaks: Every [2-3] hours for [10-30] min │
│  └─ ☑️ Human-like behavior enabled                     │
│                                                         │
│  [💾 Save Campaign] [🗑️ Delete] [📋 Duplicate]         │
└────────────────────────────────────────────────────────┘
```

**Components**:

- Campaign selector/switcher
- Tabbed settings sections
- Multi-input fields (tags, accounts)
- Range sliders (probabilities)
- Number inputs (limits, timings)
- Checkbox groups (days of week)
- Dynamic lists (whitelist, communities)
- Save/Load/Delete controls
- Campaign templates (import/export JSON)

---

### 5.5 Session Manager Page (/session)

**Purpose**: Manage Twitter account sessions

**Layout**:

```
┌────────────────────────────────────────────────────────┐
│  Session Manager                                       │
├────────────────────────────────────────────────────────┤
│  Current Account                                       │
│  ┌────────────────────────────────────────────────────┐│
│  │  @username                    🟢 Active             ││
│  │  Last login: 2 hours ago                           ││
│  │  Session expires: In 13 days                       ││
│  │                                                     ││
│  │  [🔄 Test Session] [🚪 Re-authenticate] [🗑️ Clear]  ││
│  └────────────────────────────────────────────────────┘│
│                                                         │
│  Session Health                                        │
│  ├─ Cookie status: ✅ Valid                            │
│  ├─ Rate limit status: ✅ Normal                       │
│  ├─ Account standing: ✅ Good                          │
│  └─ Last API call: 2 minutes ago                      │
│                                                         │
│  🔐 Security                                            │
│  ├─ Cookies encrypted: ✅                              │
│  ├─ Storage location: /Users/.../cookies              │
│  └─ Auto-refresh: ☑️ Enabled                           │
│                                                         │
│  📋 Session History                                    │
│  ├─ 2024-12-01 10:00 - Login successful               │
│  ├─ 2024-11-24 15:30 - Session refreshed              │
│  └─ 2024-11-20 09:15 - Login successful               │
│                                                         │
│  [+ Add Another Account]  (Coming soon)                │
└────────────────────────────────────────────────────────┘
```

**Components**:

- Account status card
- Session health indicators
- Test/Re-auth buttons
- Cookie viewer (masked)
- Session history timeline
- Multi-account switcher (future)

---

### 5.6 Selectors Manager Page (/selectors)

**Purpose**: View and manage stored selectors

**Layout**:

```
┌────────────────────────────────────────────────────────┐
│  Selectors Manager              [🔧 Test All]          │
├────────────────────────────────────────────────────────┤
│  Action Type      Selector               Status  Last  │
│  ────────────────────────────────────────────────────  │
│  tweet_input      textarea[name="text"]  ✅ OK   2h   │
│  tweet_button     button[data-testid=..] ✅ OK   2h   │
│  like_button      div[data-testid="like] ✅ OK   1h   │
│  reply_button     div[aria-label="Reply] ⚠️ HEAL  5m  │
│  follow_button    button[aria-label="Fo] ✅ OK   3h   │
│  retweet_button   div[data-testid="retwee] ✅ OK  2h   │
│                                                         │
│  [Click row to expand healing history]                 │
│                                                         │
│  ┌─ reply_button - Healing History ───────────────────┐│
│  │  2024-12-01 10:25 - Healed by AI                  ││
│  │  Old: button[data-testid="reply"]                 ││
│  │  New: div[aria-label="Reply"]                     ││
│  │  Confidence: 95%                                   ││
│  │  Status: ✅ Working                                 ││
│  │                                                     ││
│  │  Gemini Response:                                  ││
│  │  "The selector changed from button to div with    ││
│  │   aria-label attribute. New structure detected."  ││
│  │                                                     ││
│  │  [✅ Approve] [❌ Revert] [✏️ Edit Manually]         ││
│  └────────────────────────────────────────────────────┘│
│                                                         │
│  [🔄 Refresh All] [🧪 Test in Live Browser]            │
└────────────────────────────────────────────────────────┘
```

**Components**:

- Selector table (sortable, filterable)
- Status indicators (✅/⚠️/❌)
- Last verified timestamp
- Expandable healing history
- Gemini response viewer
- Test button per selector
- Manual edit modal
- Bulk refresh button

---

### 5.7 Settings Page (/settings)

**Purpose**: Global configuration

**Tabs**:

#### General

```
┌─ General Settings ─────────────────────────────────────┐
│  Application                                           │
│  ├─ Theme: [● Dark ○ Light ○ Auto]                    │
│  ├─ Language: [English ▼]                             │
│  └─ ☑️ Start minimized                                 │
│                                                         │
│  Updates                                               │
│  ├─ ☑️ Auto-update                                     │
│  ├─ Update channel: [Stable ▼]                        │
│  └─ Current version: v1.0.0                            │
│                                                         │
│  Data                                                  │
│  ├─ Database: /Users/.../automation.db (4.2 MB)       │
│  ├─ Logs retention: [30] days                         │
│  └─ [🗑️ Clear Old Data] [📦 Backup Database]          │
└────────────────────────────────────────────────────────┘
```

#### AI Configuration

```
┌─ AI Configuration ─────────────────────────────────────┐
│  Google Gemini API                                     │
│  ├─ API Key: [********************] [Test Connection] │
│  ├─ Model: [gemini-1.5-pro ▼]                         │
│  └─ ☑️ Enable self-healing selectors                   │
│                                                         │
│  Reply Generation                                      │
│  ├─ Default tone: [Friendly ▼]                        │
│  ├─ Max length: [280] characters                      │
│  ├─ Emoji usage: [● Moderate ○ Rare ○ None]          │
│  └─ ☑️ Quality filter (reject low-quality replies)     │
│                                                         │
│  CAPTCHA Handling                                      │
│  ├─ ● Try AI first, then notify                       │
│  ├─ ○ Always notify user                              │
│  └─ ☑️ Play sound on CAPTCHA detection                 │
└────────────────────────────────────────────────────────┘
```

#### Browser Settings

```
┌─ Browser Settings ─────────────────────────────────────┐
│  Patchright Configuration                              │
│  ├─ Headless mode: [○ Yes ● No (visible)]            │
│  ├─ User agent: [Chrome/120.0.0.0 ▼]                 │
│  ├─ Window size: [1920] x [1080]                      │
│  └─ ☑️ Disable images (faster loading)                 │
│                                                         │
│  Network                                               │
│  ├─ Timeout: [30] seconds                             │
│  ├─ Max retries: [3]                                  │
│  ├─ Retry delay: [2] seconds (exponential)            │
│  └─ ☑️ Detect slow internet and adjust                 │
│                                                         │
│  Selector Healing                                      │
│  ├─ Auto-approve confidence ≥ [85]%                   │
│  ├─ Max healing attempts: [3]                         │
│  └─ Fallback: [● Pause ○ Skip action ○ Continue]     │
└────────────────────────────────────────────────────────┘
```

#### Human Behavior

```
┌─ Human Behavior Simulation ────────────────────────────┐
│  Typing                                                │
│  ├─ Speed: [50-150] ms per character                  │
│  ├─ Typo rate: [5]%                                   │
│  └─ Thinking pauses: [10]% chance                     │
│                                                         │
│  Scrolling                                             │
│  ├─ Speed variance: [50]%                             │
│  ├─ Distance: [200-500] px per scroll                 │
│  └─ Pause duration: [1-3] seconds                     │
│                                                         │
│  Action Delays                                         │
│  ├─ Min delay: [2] seconds                            │
│  ├─ Max delay: [8] seconds                            │
│  ├─ Distribution: [● Gaussian ○ Uniform]              │
│  └─ ☑️ Randomize mouse movements                       │
│                                                         │
│  Breaks                                                │
│  ├─ Coffee break: Every [2-3] hours                   │
│  ├─ Duration: [10-30] minutes                         │
│  └─ ☑️ Simulate lunch break (12-1pm)                   │
└────────────────────────────────────────────────────────┘
```

#### Advanced

```
┌─ Advanced Settings ────────────────────────────────────┐
│  Developer                                             │
│  ├─ ☑️ Debug mode                                      │
│  ├─ ☑️ Verbose logging                                 │
│  ├─ ☑️ Show browser DevTools                           │
│  └─ Log level: [Debug ▼]                              │
│                                                         │
│  Automation                                            │
│  ├─ Action queue size: [100]                          │
│  ├─ Parallel tasks: [1]  (multi-account future)       │
│  └─ ☑️ Pause on error                                  │
│                                                         │
│  Security                                              │
│  ├─ Cookie encryption: [AES-256 ✅]                    │
│  ├─ API key storage: [OS Keychain ✅]                 │
│  └─ [🔒 View Security Audit Log]                       │
│                                                         │
│  Danger Zone                                           │
│  ├─ [⚠️ Reset All Settings]                            │
│  ├─ [⚠️ Clear All Data]                                │
│  └─ [⚠️ Uninstall & Delete Data]                       │
└────────────────────────────────────────────────────────┘
```

---

### 5.8 Communities Page (/communities)

**Purpose**: Manage community engagement

**Layout**:

```
┌────────────────────────────────────────────────────────┐
│  Communities                    [+ Add Community]      │
├────────────────────────────────────────────────────────┤
│  Name           URL            Status   Engaged  Last  │
│  ──────────────────────────────────────────────────────│
│  Dev Community  twitter.com/.. ✅ Active  45x    2h   │
│  BuildInPublic  twitter.com/.. ✅ Active  32x    1h   │
│  100DaysOfCode  twitter.com/.. ⏸️ Paused  18x    1d   │
│                                                         │
│  [Click to expand]                                     │
│                                                         │
│  ┌─ Dev Community ───────────────────────────────────┐ │
│  │  URL: https://twitter.com/i/communities/12345    │ │
│  │  Members: ~5,200                                  │ │
│  │  Added: 2024-11-15                                │ │
│  │                                                    │ │
│  │  Engagement Settings                              │ │
│  │  ├─ Frequency: Every [2] hours                    │ │
│  │  ├─ Like probability: [60]%                       │ │
│  │  ├─ Reply probability: [15]%                      │ │
│  │  └─ Daily limit: [20] interactions                │ │
│  │                                                    │ │
│  │  Performance                                       │ │
│  │  ├─ Total interactions: 45                        │ │
│  │  ├─ Replies posted: 7                             │ │
│  │  ├─ Likes given: 38                               │ │
│  │  └─ Avg engagement rate: 3.2%                     │ │
│  │                                                    │ │
│  │  [⏸️ Pause] [✏️ Edit] [🗑️ Remove] [👁️ View Posts]   │ │
│  └───────────────────────────────────────────────────┘ │
│                                                         │
│  [📊 View Community Analytics]                         │
└────────────────────────────────────────────────────────┘
```

**Components**:

- Community table (sortable)
- Add community modal (URL input)
- Per-community settings (expandable rows)
- Status toggles (Active/Paused)
- Performance metrics
- Quick engage button
- Analytics view

---

## 6. Complete Automation Server Architecture

### 6.1 Server File Structure

```
/automation-server
├── server.ts                    # Entry point, IPC setup
├── controller/
│   ├── campaignController.ts    # Campaign orchestration
│   ├── actionRunner.ts          # Execute individual actions
│   ├── scheduler.ts             # Time-based task scheduling
│   └── queueManager.ts          # Action queue management
├── browser/
│   ├── patchrightManager.ts     # Browser instance lifecycle
│   ├── sessionManager.ts        # Cookie handling, login
│   ├── humanBehavior.ts         # Typing, scrolling, delays
│   └── navigator.ts             # Page navigation utilities
├── automation/
│   ├── engine.ts                # Main automation loop
│   ├── tweet.ts                 # Tweet posting logic
│   ├── engage.ts                # Like, reply, retweet
│   ├── follow.ts                # Follow logic + scraping
│   ├── unfollow.ts              # Unfollow logic
│   └── communities.ts           # Community engagement
├── ai/
│   ├── geminiClient.ts          # Gemini API wrapper
│   ├── selectorHealer.ts        # Self-healing selector logic
│   ├── replyGenerator.ts        # AI reply generation
│   └── captchaSolver.ts         # CAPTCHA detection + solving
├── storage/
│   ├── db.ts                    # SQLite connection
│   ├── models.ts                # Data models
│   ├── migrations.ts            # Schema migrations
│   └── queries.ts               # Common queries
├── utils/
│   ├── logger.ts                # Winston logger
│   ├── retry.ts                 # Backoff logic
│   ├── networkDetector.ts       # Connection monitoring
│   ├── errorHandler.ts          # Error classification
│   └── validator.ts             # Input validation
└── config/
    └── config.ts                # Configuration management
```

### 6.2 Core Automation Flow

```typescript
// server.ts - Main entry point
import { setupIPC } from "./ipc";
import { CampaignController } from "./controller/campaignController";
import { Database } from "./storage/db";
import { Logger } from "./utils/logger";

class AutomationServer {
  private campaignController: CampaignController;
  private db: Database;
  private logger: Logger;

  async initialize() {
    // Initialize database
    this.db = new Database();
    await this.db.migrate();

    // Initialize logger
    this.logger = new Logger(this.db);

    // Initialize campaign controller
    this.campaignController = new CampaignController(this.db, this.logger);

    // Setup IPC listeners
    setupIPC(this.campaignController, this.logger);

    // Start health monitor
    this.startHealthMonitor();

    this.logger.info("system", "Automation server initialized");
  }

  private startHealthMonitor() {
    setInterval(async () => {
      const status = await this.campaignController.getStatus();
      this.sendToMain({ type: "health", payload: status });
    }, 5000); // Every 5 seconds
  }
}

const server = new AutomationServer();
server.initialize();
```

```typescript
// controller/campaignController.ts
export class CampaignController {
  private engine: AutomationEngine;
  private isRunning = false;
  private currentCampaign: Campaign | null = null;

  async start(campaignId: number) {
    if (this.isRunning) {
      throw new Error("Campaign already running");
    }

    // Load campaign config
    this.currentCampaign = await this.db.getCampaign(campaignId);

    // Initialize automation engine
    this.engine = new AutomationEngine(
      this.currentCampaign,
      this.db,
      this.logger,
    );

    // Start engine
    this.isRunning = true;
    await this.engine.start();

    this.logger.success(
      "campaign",
      `Started campaign: ${this.currentCampaign.name}`,
    );
  }

  async stop() {
    if (!this.isRunning) {
      return;
    }

    await this.engine.stop();
    this.isRunning = false;

    this.logger.info("campaign", "Campaign stopped");
  }

  async pause() {
    if (!this.isRunning) {
      return;
    }

    await this.engine.pause();
    this.logger.info("campaign", "Campaign paused");
  }
}
```

```typescript
// automation/engine.ts - Main automation loop
export class AutomationEngine {
  private browser: Browser;
  private page: Page;
  private status: "running" | "paused" | "stopped" = "stopped";

  async start() {
    this.status = "running";

    // Initialize browser
    this.browser = await this.patchrightManager.launch();
    this.page = await this.browser.newPage();

    // Ensure logged in
    await this.sessionManager.ensureLoggedIn(this.page);

    // Main loop
    while (this.status !== "stopped") {
      try {
        // Check if paused
        if (this.status === "paused") {
          await this.delay(5000);
          continue;
        }

        // Check internet connection
        if (!(await this.networkDetector.isOnline())) {
          await this.handleOffline();
          continue;
        }

        // Check operating hours
        if (!this.scheduler.isWithinOperatingHours()) {
          await this.delay(60000); // Check every minute
          continue;
        }

        // Get next scheduled task
        const task = await this.scheduler.getNextTask();

        if (!task) {
          await this.delay(10000);
          continue;
        }

        // Execute task
        await this.executeTask(task);

        // Human-like delay
        await this.humanBehavior.randomDelay();

        // Check for coffee break
        if (this.scheduler.shouldTakeBreak()) {
          await this.takeBreak();
        }
      } catch (error) {
        await this.handleError(error);
      }
    }

    // Cleanup
    await this.browser.close();
  }

  private async executeTask(task: Task) {
    this.logger.info("automation", `Executing: ${task.type}`);

    try {
      switch (task.type) {
        case "tweet":
          await this.tweetModule.post(this.page, task.data);
          break;

        case "engage":
          await this.engageModule.run(this.page, task.data);
          break;

        case "follow":
          await this.followModule.run(this.page, task.data);
          break;

        case "unfollow":
          await this.unfollowModule.run(this.page, task.data);
          break;

        case "community":
          await this.communitiesModule.run(this.page, task.data);
          break;

        default:
          this.logger.warn("automation", `Unknown task type: ${task.type}`);
      }

      // Log success
      await this.db.insertAction({
        campaignId: this.campaign.id,
        actionType: task.type,
        status: "success",
        details: task.data,
      });
    } catch (error) {
      await this.db.insertAction({
        campaignId: this.campaign.id,
        actionType: task.type,
        status: "failed",
        errorMessage: error.message,
      });

      throw error;
    }
  }

  private async handleError(error: Error) {
    const errorType = this.errorHandler.classify(error);

    switch (errorType) {
      case "SELECTOR_NOT_FOUND":
        await this.handleSelectorError(error);
        break;

      case "CAPTCHA_DETECTED":
        await this.handleCaptcha();
        break;

      case "NETWORK_ERROR":
        await this.handleNetworkError(error);
        break;

      case "RATE_LIMIT":
        await this.handleRateLimit();
        break;

      case "SESSION_EXPIRED":
        await this.handleSessionExpired();
        break;

      default:
        this.logger.error("automation", "Unhandled error", { error });
        this.status = "paused";
    }
  }
}
```

### 6.3 Self-Healing Selector Implementation

```typescript
// ai/selectorHealer.ts
export class SelectorHealer {
  private gemini: GeminiClient;
  private db: Database;
  private logger: Logger;

  async heal(page: Page, context: SelectorContext): Promise<string | null> {
    this.logger.info("ai", `Healing selector: ${context.actionType}`);

    try {
      // Step 1: Capture page HTML
      const html = await page.content();

      // Step 2: Reduce HTML with cheerio
      const reducedHtml = await this.reduceHtml(html, context.actionType);

      // Step 3: Build Gemini prompt
      const prompt = this.buildPrompt(reducedHtml, context);

      // Step 4: Call Gemini
      const response = await this.gemini.heal(prompt);

      // Step 5: Parse suggestions
      const suggestions = this.parseSuggestions(response);

      // Step 6: Test each suggestion
      for (const suggestion of suggestions) {
        const works = await this.testSelector(page, suggestion.css);

        if (works) {
          // Save to database
          await this.db.updateSelector({
            actionType: context.actionType,
            cssSelector: suggestion.css,
            confidence: suggestion.confidence,
            htmlContext: reducedHtml,
          });

          // Log healing event
          await this.db.insertSelectorHeal({
            selectorId: context.selectorId,
            oldSelector: context.failedSelector,
            newSelector: suggestion.css,
            geminiPrompt: prompt,
            geminiResponse: JSON.stringify(response),
            success: true,
            confidence: suggestion.confidence,
          });

          this.logger.success("ai", `Healed selector: ${suggestion.css}`);
          return suggestion.css;
        }
      }

      // All suggestions failed
      this.logger.error("ai", "All healing attempts failed");
      return null;
    } catch (error) {
      this.logger.error("ai", "Selector healing failed", { error });
      return null;
    }
  }

  private async reduceHtml(html: string, actionType: string): Promise<string> {
    const $ = cheerio.load(html);

    // Remove non-interactive elements
    $("script, style, svg, img").remove();

    // Focus on relevant sections based on action type
    let relevantSection: string;

    switch (actionType) {
      case "tweet_button":
      case "tweet_input":
        relevantSection = $('div[role="dialog"]').html() || $("main").html();
        break;

      case "like_button":
      case "reply_button":
      case "retweet_button":
        relevantSection = $("article").first().html() || $("main").html();
        break;

      default:
        relevantSection = $("main").html() || $("body").html();
    }

    // Limit size (max 200KB)
    if (relevantSection.length > 200000) {
      relevantSection = relevantSection.substring(0, 200000);
    }

    return relevantSection;
  }

  private buildPrompt(html: string, context: SelectorContext): string {
    return `You are a web automation expert specializing in CSS selectors.

**Task**: Find a reliable CSS selector for the following action on Twitter/X.

**Action**: ${context.actionDescription || context.actionType}
**Failed Selector**: ${context.failedSelector}
**Failure Reason**: ${context.failureReason || "Element not found"}

**HTML Context** (reduced):
\`\`\`html
${html}
\`\`\`

**Requirements**:
1. Return 2-3 alternative CSS selectors in order of reliability
2. Prefer data-testid attributes when available
3. Prefer aria-label or role attributes over classes
4. Avoid overly specific selectors that might break
5. Provide confidence score (0-1) for each suggestion
6. Explain why each selector should work

**Return JSON format**:
{
  "selectors": [
    {
      "css": "button[data-testid='tweetButton']",
      "confidence": 0.95,
      "reason": "Uses stable data-testid attribute"
    },
    ...
  ]
}`;
  }

  private async testSelector(page: Page, selector: string): Promise<boolean> {
    try {
      const element = await page.waitForSelector(selector, {
        timeout: 3000,
      });

      if (!element) {
        return false;
      }

      // Check if element is actually visible and clickable
      const isVisible = await element.isVisible();
      const isEnabled = await element.isEnabled();

      return isVisible && isEnabled;
    } catch {
      return false;
    }
  }
}
```

### 6.4 Human Behavior Implementation

```typescript
// browser/humanBehavior.ts
export class HumanBehavior {
  // Random delay with Gaussian distribution
  async randomDelay(minMs: number = 2000, maxMs: number = 8000) {
    const mean = (minMs + maxMs) / 2;
    const stdDev = (maxMs - minMs) / 6;

    const delay = this.gaussianRandom(mean, stdDev);
    const clampedDelay = Math.max(minMs, Math.min(maxMs, delay));

    await this.sleep(clampedDelay);
  }

  // Human-like typing with occasional typos
  async typeHumanLike(page: Page, selector: string, text: string) {
    await page.click(selector);
    await this.randomDelay(100, 300); // Cursor positioning

    for (let i = 0; i < text.length; i++) {
      const char = text[i];

      // Typing speed variation
      const typingSpeed = this.gaussianRandom(80, 40); // 50-150ms
      await page.type(selector, char, { delay: typingSpeed });

      // Random typo (5% chance)
      if (Math.random() < 0.05 && i < text.length - 1) {
        // Type wrong character
        const wrongChar = this.getRandomChar();
        await page.type(selector, wrongChar, { delay: typingSpeed });

        // Realize mistake (pause)
        await this.randomDelay(200, 500);

        // Backspace
        await page.keyboard.press("Backspace");
        await this.randomDelay(100, 200);
      }

      // Random thinking pause (10% chance)
      if (Math.random() < 0.1) {
        await this.randomDelay(500, 2000);
      }
    }
  }

  // Human-like scrolling
  async humanScroll(page: Page) {
    const scrolls = this.randomInt(3, 7);

    for (let i = 0; i < scrolls; i++) {
      const scrollDistance = this.randomInt(200, 500);

      await page.evaluate((distance) => {
        window.scrollBy({
          top: distance,
          behavior: "smooth",
        });
      }, scrollDistance);

      // Pause to "read"
      await this.randomDelay(1000, 3000);

      // Occasionally scroll back up (20% chance)
      if (Math.random() < 0.2) {
        await page.evaluate(() => {
          window.scrollBy({
            top: -100,
            behavior: "smooth",
          });
        });
        await this.randomDelay(500, 1000);
      }
    }
  }

  // Random mouse movements
  async randomMouseMovement(page: Page) {
    const x = this.randomInt(100, 1200);
    const y = this.randomInt(100, 800);

    await page.mouse.move(x, y, {
      steps: this.randomInt(5, 15),
    });
  }

  // Coffee break simulation
  async coffeeBreak() {
    const duration = this.randomInt(
      10 * 60 * 1000, // 10 minutes
      30 * 60 * 1000, // 30 minutes
    );

    this.logger.info(
      "automation",
      `Taking coffee break for ${Math.round(duration / 60000)} minutes`,
    );

    await this.sleep(duration);
  }

  // Gaussian random number generator (Box-Muller transform)
  private gaussianRandom(mean: number, stdDev: number): number {
    const u1 = Math.random();
    const u2 = Math.random();

    const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);

    return z0 * stdDev + mean;
  }

  private randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  private getRandomChar(): string {
    const chars = "abcdefghijklmnopqrstuvwxyz";
    return chars[this.randomInt(0, chars.length - 1)];
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
```

### 6.5 Network Resilience

```typescript
// utils/networkDetector.ts
export class NetworkDetector {
  private logger: Logger;
  private maxRetries = 5;
  private baseWaitTime = 2000;
  private maxWaitTime = 60000;

  async isOnline(): Promise<boolean> {
    try {
      const response = await fetch("https://www.google.com/generate_204", {
        method: "HEAD",
        timeout: 5000,
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  async checkLatency(): Promise<"fast" | "normal" | "slow"> {
    const start = Date.now();

    try {
      await fetch("https://www.google.com/generate_204", {
        method: "HEAD",
        timeout: 5000,
      });

      const latency = Date.now() - start;

      if (latency < 500) return "fast";
      if (latency < 2000) return "normal";
      return "slow";
    } catch {
      return "slow";
    }
  }

  async waitForElement(
    page: Page,
    selector: string,
    actionType: string,
    context?: any,
  ): Promise<{ found: boolean; selector?: string }> {
    let retries = 0;
    let waitTime = this.baseWaitTime;
    let currentSelector = selector;

    while (retries < this.maxRetries) {
      try {
        // Adjust timeout based on network speed
        const networkSpeed = await this.checkLatency();
        const timeout = networkSpeed === "slow" ? waitTime * 2 : waitTime;

        await page.waitForSelector(currentSelector, { timeout });
        return { found: true, selector: currentSelector };
      } catch (error) {
        retries++;

        this.logger.warn(
          "network",
          `Attempt ${retries}/${this.maxRetries} failed for ${actionType}`,
        );

        // Check if still online
        if (!(await this.isOnline())) {
          this.logger.error("network", "No internet connection");
          throw new Error("OFFLINE");
        }

        // Try selector healing if max retries reached
        if (retries >= this.maxRetries) {
          this.logger.warn(
            "network",
            `Selector failed, attempting heal: ${actionType}`,
          );

          const healed = await this.selectorHealer.heal(page, {
            actionType,
            failedSelector: currentSelector,
            failureReason: "Element not found after retries",
            ...context,
          });

          if (healed) {
            currentSelector = healed;
            retries = 0; // Reset retries with new selector
            continue;
          }

          return { found: false };
        }

        // Exponential backoff
        waitTime = Math.min(waitTime * 2, this.maxWaitTime);
        await this.sleep(waitTime);
      }
    }

    return { found: false };
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
```

---

## 7. IPC Message Protocol

### 7.1 Message Types

```typescript
// shared/types.ts

// ============= Renderer → Main → Server =============

interface IPCRequest {
  // Campaign control
  "campaign:start": { campaignId: number };
  "campaign:stop": void;
  "campaign:pause": void;
  "campaign:resume": void;
  "campaign:status": void;

  // Tweet actions
  "tweet:post": { content: string; media?: string[] };
  "tweet:draft": { content: string };

  // Settings
  "settings:get": void;
  "settings:update": Partial<Settings>;
  "settings:reset": void;

  // Session
  "session:login": void;
  "session:test": void;
  "session:clear": void;

  // Logs
  "logs:get": {
    limit?: number;
    level?: string;
    startDate?: string;
    endDate?: string;
  };
  "logs:clear": void;
  "logs:export": { format: "csv" | "json" };

  // Analytics
  "analytics:get": { startDate: string; endDate: string };
  "analytics:export": { format: "csv" | "json" };

  // Selectors
  "selector:test": { actionType: string };
  "selector:approve": { healId: number };
  "selector:edit": { actionType: string; newSelector: string };
  "selector:refresh-all": void;

  // Follow/Unfollow
  "follow:add-whitelist": { username: string };
  "follow:remove-whitelist": { username: string };

  // Communities
  "community:add": { name: string; url: string };
  "community:remove": { id: number };
  "community:toggle": { id: number; active: boolean };
  "community:engage": { id: number }; // Manual engage

  // CAPTCHA
  "captcha:solved": void;
}

// ============= Server → Main → Renderer =============

interface IPCResponse {
  // Status updates
  "campaign:status": {
    status: "running" | "paused" | "stopped";
    currentAction?: string;
    lastAction?: {
      type: string;
      timestamp: string;
    };
  };

  // Settings
  "settings:data": Settings;

  // Logs (real-time stream)
  "log:entry": LogEntry;

  // Metrics (real-time)
  "metrics:update": RealtimeMetrics;

  // Selector healing
  "selector:heal-request": {
    healId: number;
    actionType: string;
    oldSelector: string;
    suggestions: Array<{
      css: string;
      confidence: number;
      reason: string;
    }>;
    autoApproved: boolean;
  };

  "selector:healed": {
    actionType: string;
    newSelector: string;
    confidence: number;
  };

  // CAPTCHA
  "captcha:detected": {
    url: string;
    screenshot?: string; // base64
  };

  // Errors
  error: {
    type: string;
    message: string;
    details?: any;
    fatal: boolean;
  };

  // Notifications
  notification: {
    type: "success" | "info" | "warn" | "error";
    title: string;
    message: string;
  };

  // Task completion
  "task:completed": {
    type: string;
    success: boolean;
    details?: any;
  };
}
```

### 7.2 IPC Implementation

```typescript
// electron/main.ts
import { spawn, ChildProcess } from "child_process";
import { ipcMain } from "electron";

class ElectronMain {
  private automationServer: ChildProcess;
  private mainWindow: BrowserWindow;

  async startAutomationServer() {
    // Spawn automation server as child process
    this.automationServer = spawn("node", [
      path.join(__dirname, "../automation-server/dist/server.js"),
    ]);

    // Stream logs from server
    this.automationServer.stdout.on("data", (data) => {
      const message = data.toString();
      try {
        const parsed = JSON.parse(message);
        this.forwardToRenderer(parsed);
      } catch {
        // Raw log output
        console.log("Server:", message);
      }
    });

    this.automationServer.stderr.on("data", (data) => {
      console.error("Server Error:", data.toString());
    });

    this.automationServer.on("exit", (code) => {
      console.log(`Server exited with code ${code}`);
      if (code !== 0) {
        this.mainWindow.webContents.send("error", {
          type: "SERVER_CRASH",
          message: "Automation server crashed",
          fatal: true,
        });
      }
    });

    // Setup IPC handlers
    this.setupIPCHandlers();
  }

  private setupIPCHandlers() {
    // Campaign control
    ipcMain.handle("campaign:start", async (event, data) => {
      this.automationServer.send({ type: "campaign:start", payload: data });
      return { success: true };
    });

    ipcMain.handle("campaign:stop", async () => {
      this.automationServer.send({ type: "campaign:stop" });
      return { success: true };
    });

    // Settings
    ipcMain.handle("settings:get", async () => {
      return new Promise((resolve) => {
        this.automationServer.send({ type: "settings:get" });

        const handler = (data: any) => {
          if (data.type === "settings:data") {
            this.automationServer.off("message", handler);
            resolve(data.payload);
          }
        };

        this.automationServer.on("message", handler);
      });
    });

    // ... more handlers
  }

  private forwardToRenderer(message: any) {
    this.mainWindow.webContents.send(message.type, message.payload);
  }
}
```

```typescript
// src/renderer/lib/ipc.ts
import { ipcRenderer } from "electron";

export class IPCClient {
  // Send request to main process
  async send<T extends keyof IPCRequest>(
    channel: T,
    data?: IPCRequest[T],
  ): Promise<any> {
    return await ipcRenderer.invoke(channel, data);
  }

  // Listen for events from main process
  on<T extends keyof IPCResponse>(
    channel: T,
    callback: (data: IPCResponse[T]) => void,
  ): () => void {
    const handler = (_event: any, data: any) => callback(data);
    ipcRenderer.on(channel, handler);

    // Return cleanup function
    return () => ipcRenderer.removeListener(channel, handler);
  }

  // One-time listener
  once<T extends keyof IPCResponse>(
    channel: T,
    callback: (data: IPCResponse[T]) => void,
  ): void {
    ipcRenderer.once(channel, (_event, data) => callback(data));
  }
}

export const ipc = new IPCClient();
```

---

## 8. Complete Implementation Timeline

### **Phase 1: Foundation (Days 1-2)**

#### Day 1: Project Setup

- [ ] Initialize monorepo structure
- [ ] Setup Electron + React + TypeScript
- [ ] Configure Vite for renderer
- [ ] Configure TypeScript for automation server
- [ ] Setup SQLite database connection
- [ ] Create all database tables (run migrations)
- [ ] Setup Winston logger
- [ ] Configure shadcn/ui components
- [ ] Setup Tailwind CSS
- [ ] Create basic Electron window
- [ ] Implement child process spawning

#### Day 2: Core Infrastructure

- [ ] Complete IPC protocol (Main ↔ Server ↔ Renderer)
- [ ] Session manager (cookie save/load)
- [ ] Patchright browser integration
- [ ] Basic navigation utilities
- [ ] Settings storage and retrieval
- [ ] Logger integration (DB + IPC streaming)
- [ ] Basic error handling framework

### **Phase 2: Automation Core (Days 3-5)**

#### Day 3: Basic Actions

- [ ] Tweet posting module
  - [ ] Text tweets
  - [ ] Character count validation
  - [ ] Success verification
- [ ] Like functionality
  - [ ] Find tweet
  - [ ] Click like button
  - [ ] Verify liked
- [ ] Follow functionality
  - [ ] Navigate to profile
  - [ ] Click follow
  - [ ] Verify followed
- [ ] Basic human delays (random wait)
- [ ] Action logging to database

#### Day 4: Intelligence

- [ ] Gemini API client
- [ ] Selector healer implementation
  - [ ] HTML reduction (cheerio)
  - [ ] Prompt building
  - [ ] Suggestion testing
  - [ ] Database storage
- [ ] AI reply generator
  - [ ] Context understanding
  - [ ] Tone customization
  - [ ] Quality filtering
- [ ] CAPTCHA detection
- [ ] Network detector and retry logic

#### Day 5: Enhanced Automation

- [ ] Retweet functionality
- [ ] Reply/comment functionality (with AI)
- [ ] Unfollow logic with time tracking
- [ ] Engagement module (timeline scrolling)
- [ ] Probability-based engagement
- [ ] Human behavior simulation
  - [ ] Human-like typing
  - [ ] Scrolling patterns
  - [ ] Random mouse movements
- [ ] Campaign controller and scheduler

### **Phase 3: UI Development (Days 6-8)**

#### Day 6: Core Pages

- [ ] Dashboard page
  - [ ] Metric cards
  - [ ] Control buttons
  - [ ] Activity timeline
  - [ ] Status indicator
- [ ] Log viewer page
  - [ ] Virtual scrolling table
  - [ ] Color-coded levels
  - [ ] Filters (level, source, search)
  - [ ] Auto-scroll toggle
  - [ ] Export functionality
- [ ] Session manager page
  - [ ] Login status
  - [ ] Test/clear buttons
  - [ ] Health indicators

#### Day 7: Configuration UI

- [ ] Campaigns page
  - [ ] Campaign configuration form
  - [ ] Tweet settings section
  - [ ] Engagement settings section
  - [ ] Follow/unfollow settings
  - [ ] Schedule configuration
  - [ ] Save/load campaigns
- [ ] Settings page
  - [ ] General tab
  - [ ] AI configuration tab
  - [ ] Browser settings tab
  - [ ] Human behavior tab
  - [ ] Advanced tab

#### Day 8: Analytics & Polish

- [ ] Analytics page
  - [ ] Recharts integration
  - [ ] Follower growth line chart
  - [ ] Engagement bar chart
  - [ ] Engagement pie chart
  - [ ] Date range picker
  - [ ] Export buttons
- [ ] Selectors manager page
  - [ ] Selector table
  - [ ] Healing history viewer
  - [ ] Test functionality
  - [ ] Manual edit modal
- [ ] Communities page
  - [ ] Community list
  - [ ] Add community modal
  - [ ] Per-community settings

### **Phase 4: Advanced Features (Days 9-12)**

#### Day 9: Advanced Engagement

- [ ] Hashtag targeting
- [ ] Competitor follower scraping
- [ ] Similar account discovery
- [ ] Pre-follow engagement (like tweets)
- [ ] Follow-back detection
- [ ] Whitelist management
- [ ] Smart filtering (profile pic, activity, followers)

#### Day 10: Communities Module

- [ ] Community engagement logic
- [ ] Per-community tracking
- [ ] Frequency controls
- [ ] Performance metrics
- [ ] Quick engage functionality

#### Day 11: Enhanced Human Behavior

- [ ] Typo simulation + correction
- [ ] Coffee break implementation
- [ ] Operating hours enforcement
- [ ] Day-of-week scheduling
- [ ] Lunch break simulation
- [ ] Variable action patterns

#### Day 12: Analytics Engine

- [ ] Daily snapshot generation
- [ ] Metrics aggregation queries
- [ ] Historical data processing
- [ ] Top tweets calculation
- [ ] Follow-back rate computation
- [ ] Community stats aggregation
- [ ] CSV/JSON export implementation

### **Phase 5: Polish & Production (Days 13-15)**

#### Day 13: Error Handling & Recovery

- [ ] Complete error classification system
- [ ] Graceful degradation
- [ ] Auto-recovery strategies
- [ ] User notifications (sound + visual)
- [ ] CAPTCHA manual solve flow
- [ ] Session expiry handling
- [ ] Rate limit detection and pause

#### Day 14: Testing & Bug Fixes

- [ ] End-to-end automation testing
- [ ] Selector healing testing (modify HTML)
- [ ] Network resilience testing (slow connection)
- [ ] UI responsiveness testing
- [ ] IPC communication testing
- [ ] Data persistence testing
- [ ] Multi-hour stability testing
- [ ] Fix identified bugs

#### Day 15: Packaging & Documentation

- [ ] Electron builder configuration
- [ ] App icon and branding
- [ ] Build for macOS/Windows/Linux
- [ ] Test installers
- [ ] Create user documentation
- [ ] Create troubleshooting guide
- [ ] Prepare release notes
- [ ] Final QA pass

---

## 9. Technology Stack & Dependencies

### 9.1 Complete Package.json

```json
{
  "name": "x-automation-app",
  "version": "1.0.0",
  "description": "AI-powered Twitter/X automation with self-healing selectors",
  "main": "electron/dist/main.js",
  "scripts": {
    "dev": "concurrently \"npm run dev:server\" \"npm run dev:electron\"",
    "dev:server": "nodemon --watch automation-server automation-server/server.ts",
    "dev:electron": "vite && electron .",
    "build": "npm run build:renderer && npm run build:server && npm run build:electron",
    "build:renderer": "vite build",
    "build:server": "tsc -p automation-server/tsconfig.json",
    "build:electron": "tsc -p electron/tsconfig.json",
    "package": "electron-builder --dir",
    "dist": "electron-builder",
    "dist:mac": "electron-builder --mac",
    "dist:win": "electron-builder --win",
    "dist:linux": "electron-builder --linux"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "electron": "^28.0.0",
    "express": "^4.18.2",
    "patchright": "^1.48.0",
    "@google/generative-ai": "^0.1.3",
    "better-sqlite3": "^9.2.2",
    "cheerio": "^1.0.0-rc.12",
    "winston": "^3.11.0",
    "recharts": "^2.10.3",
    "react-window": "^1.8.10",
    "lucide-react": "^0.294.0",
    "date-fns": "^3.0.6",
    "zod": "^3.22.4",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.1.0",
    "keytar": "^7.9.0",
    "node-fetch": "^3.3.2"
  },
  "devDependencies": {
    "@types/react": "^18.2.43",
    "@types/react-dom": "^18.2.17",
    "@types/node": "^20.10.5",
    "@types/better-sqlite3": "^7.6.8",
    "@types/express": "^4.17.21",
    "typescript": "^5.3.3",
    "vite": "^5.0.8",
    "electron-builder": "^24.9.1",
    "@vitejs/plugin-react": "^4.2.1",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.32",
    "eslint": "^8.56.0",
    "prettier": "^3.1.1",
    "nodemon": "^3.0.2",
    "ts-node": "^10.9.2",
    "concurrently": "^8.2.2"
  }
}
```

### 9.2 Electron Builder Config

```json
{
  "appId": "com.yourcompany.x-automation",
  "productName": "X Automation",
  "directories": {
    "output": "dist",
    "buildResources": "build"
  },
  "files": [
    "electron/dist/**/*",
    "automation-server/dist/**/*",
    "renderer/dist/**/*",
    "node_modules/**/*",
    "package.json"
  ],
  "mac": {
    "category": "public.app-category.productivity",
    "target": ["dmg", "zip"],
    "icon": "build/icon.icns",
    "hardenedRuntime": true,
    "gatekeeperAssess": false,
    "entitlements": "build/entitlements.mac.plist",
    "entitlementsInherit": "build/entitlements.mac.plist"
  },
  "win": {
    "target": ["nsis", "portable"],
    "icon": "build/icon.ico"
  },
  "linux": {
    "target": ["AppImage", "deb", "rpm"],
    "icon": "build/icon.png",
    "category": "Utility"
  },
  "nsis": {
    "oneClick": false,
    "allowToChangeInstallationDirectory": true
  }
}
```

---

## 10. Success Criteria & Quality Gates

### MVP Success Criteria (Day 5)

- ✅ Can login and save Twitter session
- ✅ Can post a tweet
- ✅ Can like tweets on timeline
- ✅ Can follow users
- ✅ Logs appear in real-time in UI
- ✅ Start/stop campaign works
- ✅ Basic error handling with retries
- ✅ Selectors stored in database

### Production-Ready Criteria (Day 15)

- ✅ Self-healing fixes 90%+ of broken selectors
- ✅ CAPTCHA detection works 100%
- ✅ Can run unattended for 8+ hours
- ✅ Human behavior passes casual inspection
- ✅ All engagement types work (like/reply/retweet)
- ✅ Follow/unfollow with time tracking works
- ✅ Analytics dashboard shows accurate data
- ✅ App packages and installs on all platforms
- ✅ Zero crashes during 24-hour test
- ✅ Network interruptions handled gracefully

---

## 11. Security & Compliance

### Security Measures

1. **API Key Storage**: Keytar (OS keychain integration)
2. **Cookie Encryption**: AES-256 encryption at rest
3. **IPC Validation**: All messages validated before processing
4. **Rate Limiting**: Hard caps to prevent account suspension
5. **Minimal Permissions**: Child process runs with restricted access
6. **No Sensitive Logging**: Passwords/tokens never logged
7. **Secure Updates**: Code signing for auto-updates

### Twitter/X ToS Compliance

1. **Human-like behavior**: Realistic delays and patterns
2. **Rate respect**: Stay well below API/action limits
3. **No spam**: Quality checks on AI-generated content
4. **Disclosure**: Users aware this is automation
5. **Personal use**: Not for bulk/commercial spam

---

## 12. Risk Mitigation

| Risk               | Likelihood | Impact | Mitigation                          |
| ------------------ | ---------- | ------ | ----------------------------------- |
| Account suspension | Medium     | High   | Conservative limits, human behavior |
| Selector breakage  | High       | Medium | Self-healing with Gemini            |
| Gemini API costs   | Low        | Low    | Cache results, rate limit calls     |
| Detection by X     | Medium     | High   | Randomization, realistic patterns   |
| Data loss          | Low        | Medium | SQLite WAL mode, auto-backups       |
| Browser crashes    | Medium     | Medium | Auto-restart, checkpoint saving     |
| Network failures   | High       | Low    | Retry logic, offline detection      |

---

## 13. Future Enhancements (Post-MVP)

### Phase 2 Features

- [ ] Multi-account support with switcher
- [ ] Campaign templates marketplace
- [ ] Advanced analytics (sentiment, best times)
- [ ] Webhook integrations (Discord, Slack)
- [ ] Custom automation scripts (user-defined)
- [ ] A/B testing for tweets
- [ ] Engagement heatmap calendar
- [ ] Mobile companion app (monitor only)

### Phase 3 Features

- [ ] Cloud sync for campaigns
- [ ] Team collaboration features
- [ ] White-label branding
- [ ] Plugin system for extensions
- [ ] Advanced AI features (GPT-4 integration)
- [ ] Competitor intelligence dashboard
- [ ] Automated reporting (weekly/monthly)
- [ ] API for third-party integrations

---

## 14. Support & Maintenance Plan

### User Support

- In-app help tooltips
- Troubleshooting guide (searchable)
- Video tutorials (YouTube)
- Community Discord server
- Email support (ticketing system)

### Maintenance

- Weekly selector updates (Twitter UI changes)
- Monthly feature updates
- Quarterly major releases
- Bug fixes within 48 hours
- Security patches immediate

### Monitoring

- Sentry for error tracking
- Analytics on feature usage
- Selector healing success rate
- Average session duration
- Crash reports

---

## 15. Final Checklist

### Pre-Launch

- [ ] All core features implemented
- [ ] 24-hour stability test passed
- [ ] Security audit completed
- [ ] Documentation written
- [ ] Video tutorials recorded
- [ ] Landing page ready
- [ ] Support channels set up

### Launch Day

- [ ] App submitted to update server
- [ ] Announcement on social media
- [ ] Press release (if applicable)
- [ ] Monitor error rates
- [ ] Support team ready
- [ ] Backup maintainer assigned

### Post-Launch (Week 1)

- [ ] Monitor crash reports
- [ ] Respond to support tickets
- [ ] Gather user feedback
- [ ] Hotfix critical bugs
- [ ] Plan first update

---

**This merged PRD combines the best of both documents: the solid 3-process architecture and IPC design from Document 2, with the rich feature set, sophisticated automation logic, and comprehensive analytics from Document 1. Follow the 15-day timeline for a production-ready application.**
