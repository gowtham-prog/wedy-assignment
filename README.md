# Wedding Vendor Contract Builder

A contract management solution built for wedding and event vendors (photographers, caterers, florists). It streamlines contract creation, editing, and digital signing with AI-assisted content generation.

## 🚀 Features

* **Authentication** – Role-based login with test accounts for Photographer, Caterer, and Florist
* **Contract Management** – Full CRUD, status tracking (Draft → Signed), client & event details, search/filter
* **AI Assistant** – Generates professional contract language with editable, role-specific templates
* **Digital Signing** – Drawn or typed signatures, touch/mouse support, secure storage
* **Dashboard** – Contract stats, quick actions, responsive layout, data backup/restore

## 🛠 Tech Stack

* **Frontend:** Next.js 14, TypeScript, Tailwind CSS, shadcn/ui
* **Data:** JSON-based storage

## 🏃 Getting Started

### 1. Installation

```bash
git clone https://github.com/gowtham-prog/wedy-assignment.git

cd vendor-contract-management

npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

### 2. Test Accounts

| Role         | Email                                                 | Password    |
| ------------ | ----------------------------------------------------- | ----------- |
| Photographer | [photographer@test.com](mailto:photographer@test.com) | password123 |
| Caterer      | [caterer@test.com](mailto:caterer@test.com)           | password123 |
| Florist      | [florist@test.com](mailto:florist@test.com)           | password123 |

## 📖 Usage

1. **Login** with a test account
2. **Create & edit contracts** – add client details, choose packages
3. **Use AI Assistant** – generate or refine contract text
4. **Sign contracts** – draw or type signature
5. **Manage contracts** – filter, edit, export/import data

## 🏗 Architecture

* **LocalStorage** for session & data persistence
* **React hooks** for state management
* **AI integration** for contract content templates
* **Responsive UI** with role-specific branding
