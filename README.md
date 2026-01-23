# Tilottoma Bangla Group - ERP/POS System

A comprehensive business management system designed for **Tilottoma Bangla Group**, featuring integrated modules for Point of Sale (POS), Invoicing, Accounting, Inventory, and Branch Management. Built as a Progressive Web App (PWA) to ensure accessibility and offline resilience.

## 🚀 Key Features

### 📦 Sales & Invoicing
- **Multi-channel Sales**: Full POS system for retail operations.
- **Workflow Management**: Support for Sale, Sale Return, Sale Drafts, and Delivery Challans.
- **Order Tracking**: Manage undelivered and cancelled orders seamlessly.

### 📊 Accounting & Finance
- **Chart of Accounts**: Comprehensive financial structure for detailed reporting.
- **Cash Management**: Track bank and cash transactions efficiently.
- **Payment Processing**: Integrated payment tracking for customers and vendors.

### 🏢 Inventory & Branch Management
- **Item Registry**: Detailed tracking of items and materials.
- **Stock Analysis**: Tools for monitoring inventory levels and movement.
- **Multi-Branch Support**: Management of operations across different physical locations.

### 📱 Modern PWA Features
- **Offline Capabilities**: Service worker integration for continued operation without internet.
- **Installable**: Manifest support for installation on desktop and mobile devices.

## 🛠 Tech Stack

- **Backend**: PHP (Core)
- **Frontend**: AngularJS, Mustache Templates, Vanilla CSS
- **Database**: MySQL
- **PWA**: Service Workers (`sw.js`), `manifest.json`
- **Key Libraries**:
  - `mike42/escpos-php`: For POS printing.
  - `picqer/php-barcode-generator`: Barcode generation for inventory.
  - `shuchkin/simplexlsx`: Excel data import/export.
  - `sendgrid/sendgrid`: Email notifications.

## 📂 Project Structure

- `/controllers`: Application business logic and API endpoints.
- `/templates`: UI components and page layouts.
- `/static`: Assets including images, icons, and JavaScript libraries.
- `/initializer`: Initial setup scripts and SQL dumps.
- `/api`: External API integrations.

## ⚙️ Getting Started

1. **Database Setup**: Import the SQL files located in `/initializer` (e.g., `tilottoma.sql`).
2. **Configuration**: Configure your database credentials in `controllers/installer/db-config.php`.
3. **Environment**: Ensure your web server supports PHP and MySQL.

---
*Developed for Tilottoma Bangla Group.*