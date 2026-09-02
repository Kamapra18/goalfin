# GoalFin - Aplikasi Pengelola Keuangan Pribadi

![Demo Aplikasi GoalFin](./assets/images/demo.jpeg)

```
**Nama:** I Kadek Mario Prayoga
**Mata Kuliah:** Pemrograman Mobile
**Dosen Pengampu:** Ida Bagus Kresna Sudiatmika, S.Kom.,M.T.

**Demo Aplikasi:** https://abr.ge/3b57dd
```

---

## 1. Tentang Aplikasi

GoalFin adalah aplikasi mobile untuk mengelola keuangan pribadi dan mencapai target finansial. Aplikasi ini membantu pengguna mencatat pemasukan dan pengeluaran harian, mengkategorikan transaksi, melihat statistik pengeluaran, serta membuat dan melacak progress goals keuangan. Data tersimpan secara cloud dan dapat diakses kapan saja dengan sistem autentikasi yang aman.

---

## 2. Fitur Utama

### Authentication

- Register dan login dengan email/password
- Session management otomatis
- Logout dengan aman

### Manajemen Transaksi

- Input pemasukan dan pengeluaran
- Kategorisasi transaksi otomatis
- Alokasi dana ke goals tertentu
- Riwayat transaksi lengkap dengan filter

### Goals Management

- Buat target keuangan dengan nominal
- Track progress secara real-time
- Auto-update saat ada transaksi dialokasikan
- Edit dan hapus goals

### Dashboard & Statistik

- Ringkasan saldo terkini
- Total pemasukan dan pengeluaran
- Grafik proporsi per kategori
- Daftar transaksi terbaru
- Summary goals aktif

### Profile & Settings

- Informasi user
- Dark/Light mode toggle
- Logout

---

## 3. Struktur Project

```
goalfin/
├── app/
│   ├── (auth)/              # Auth screens
│   │   ├── _layout.tsx
│   │   ├── login.tsx
│   │   └── register.tsx
│   ├── (tabs)/              # Main app screens
│   │   ├── _layout.tsx
│   │   ├── index.tsx        # Home/Dashboard
│   │   ├── goals.tsx
│   │   └── profile.tsx
|   |   └── about.tsx
│   ├── goal/
│   │   └── [id].tsx         # Goal detail dynamic route
│   ├── _layout.tsx          # Root layout
│
│
├── components/
│   ├── home/                # Home screen components
│   ├── FAB.tsx              # Floating Action Button
│   └── Modallainnya.tsx
│
├── hooks/
│   ├── useAuth.tsx
│   ├── useBalance.ts
│   ├── useCategories.ts
│   ├── useGoals.ts
│   └── useTransactions.ts
│
├── lib/
│   ├── supabase.ts          # Supabase client
│   ├── utils.ts             # Helper functions
│   └── constants.ts
│
├── theme/
│   └── theme.ts             # Template Color
│   └── themeContext.tsx     # Dark/Light theme
│
└── types/
    └── index.ts             # TypeScript types
```

---

## 4. Alur Aplikasi

### First Launch

```
App Start
  └─> Check Auth Status
      ├─> Not Logged In → Login Screen
      └─> Logged In → Home Screen (Tabs)
```

### Authentication Flow

```
Register
  └─> Input email, password, name
      └─> Create account
          └─> Redirect to Login

Login
  └─> Input email, password
      └─> Authenticate
          ├─> Success → Home Screen
          └─> Error → Show error message
```

### Main App Flow

```
Home Screen
  ├─> View balance & stats
  ├─> View recent transactions
  ├─> View goals summary
  └─> FAB (+) → Add Transaction
      └─> Modal Form
          ├─> Select Income/Expense
          ├─> Input amount
          ├─> Select category
          ├─> Allocate to goal (optional)
          ├─> Add note
          └─> Submit → Update data

Goals Screen
  ├─> View all goals
  ├─> Add new goal
  └─> Click goal → Goal Detail
      ├─> View progress
      ├─> View allocation history
      └─> Edit/Delete goal

Profile Screen
  ├─> View user info
  ├─> Toggle theme
  └─> Logout → Back to Login
```

### Data Flow

```
User Action
  └─> Hook (useTransactions, useGoals, etc)
      └─> Supabase API
          └─> Database (PostgreSQL)
              ├─> RLS Check (Row Level Security)
              ├─> Trigger Execution (auto-update goals)
              └─> Return Data
                  └─> Update UI
```

---

## 5. Panduan Penggunaan Aplikasi

1. Register akun baru
2. Login dengan kredensial
3. Di Home, klik tombol (+) untuk tambah transaksi
4. Pilih jenis (Pemasukan/Pengeluaran)
5. Isi form dan simpan
6. Buat goals di menu Goals
7. Alokasikan pemasukan ke goals saat input transaksi
8. Monitor progress di dashboard

---

## 6. Schema Database

### Table: categories

```sql
id              UUID PRIMARY KEY
name            VARCHAR(50)
type            VARCHAR(10) CHECK (income/expense)
color           VARCHAR(7)
is_default      BOOLEAN
created_at      TIMESTAMP
```

### Table: goals

```sql
id              UUID PRIMARY KEY
user_id         UUID REFERENCES auth.users
name            VARCHAR(100)
target_amount   DECIMAL(15,2)
current_amount  DECIMAL(15,2) DEFAULT 0
is_completed    BOOLEAN DEFAULT false
created_at      TIMESTAMP
updated_at      TIMESTAMP
```

### Table: transactions

```sql
id              UUID PRIMARY KEY
user_id         UUID REFERENCES auth.users
category_id     UUID REFERENCES categories
goal_id         UUID REFERENCES goals (nullable)
amount          DECIMAL(15,2)
type            VARCHAR(10) CHECK (income/expense)
date            DATE
note            TEXT (nullable)
created_at      TIMESTAMP
```

### Views

- `user_balance_summary`: Total income, expense, balance per user
- `user_monthly_summary`: Monthly income/expense per user

### Triggers

- Auto-update `goals.updated_at` saat update
- Auto-update `goals.current_amount` saat transaksi dengan goal_id dibuat
- Auto-decrease `goals.current_amount` saat transaksi dihapus

### Security

- Row Level Security (RLS) enabled
- Users hanya dapat mengakses data mereka sendiri
- Categories dapat dibaca oleh semua authenticated users

---

## License

## ## License

Copyright (c) 2025 Kamapra

Kode ini bebas digunakan, disalin, dimodifikasi, dan digabungkan untuk keperluan apa pun, selama mencantumkan atribusi penulis asli.
