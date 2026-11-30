# Scalino Artisan Café — Frontend & Admin Console

A responsive React 18 + Vite web application built for the Scalino Technologies Machine Test, featuring a public-facing **Customer Website** and a full-featured **Admin Management Dashboard** powered exclusively by the documented Swagger v1 backend APIs.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Main Features](#main-features)
3. [Technology Stack](#technology-stack)
4. [Project Architecture](#project-architecture)
5. [Folder Structure](#folder-structure)
6. [Customer Website Modules](#customer-website-modules)
7. [Admin Panel Modules](#admin-panel-modules)
8. [API Integration & Endpoints](#api-integration--endpoints)
9. [Environment Configuration](#environment-configuration)
10. [Installation & Running Locally](#installation--running-locally)
11. [Authentication Note & Known Limitations](#authentication-note--known-limitations)

---

## Project Overview

This repository contains the frontend application inside `frontend/`. Every dynamic view—menus, categories, team profiles, customer testimonials, opening hours, table reservations, and contact inquiries—communicates directly with `https://mockapi.scalinotechnologies.com/api/v1` using Axios, validating the backend `ResponseWrapper` contract (`ResponseCode === 200`). No mock APIs, static menu datasets, or fabricated endpoints are used.

---

## Main Features

### Customer Website
- **Editorial Café Experience:** Warm cream, espresso brown, and muted gold visual system with `Playfair Display` + `Inter` typography and responsive desktop, tablet, and mobile layouts.
- **Dynamic Menu & Visual Category Browsing:** Priority-sorted image-based category cards, live keyword search, active-item filtering, original vs. offer price display, and recommendation badges.
- **Café Story, Team & Testimonials:** Live team profiles (`ImagePath`), guest reviews (`CustomerImagePath`) supporting both 5-point and 10-point rating scales, and real-time opening hours (`IsClosed` status).
- **Table Reservations & Contact Inquiries:** Client-validated forms mapped strictly to Swagger `ReservationModel` and `ContactUsModel` request payloads with loading states and toast/inline feedback.

### Admin Panel
- **Operations Dashboard:** Live aggregate KPIs across menus, categories, team members, testimonials, reservations, and contact messages, plus recent reservations and inquiries.
- **Full CRUD Management:** Create, edit, search, filter, and delete (with confirmation modals) for Menu Categories, Menu Items, Team Members, Testimonials, and Opening Hours.
- **Base64 Image Uploads:** Client-side image conversion (`fileToBase64`) with file validation, preview, and `ExistingImagePath` / `CustomerExistingImagePath` preservation during edits.
- **Inbox Views:** Searchable Reservations and Contact Messages tables with read-only detail modals (`getReservationById`, `getContactUsById`) and delete confirmation.

---

## Technology Stack

- **UI Library:** React 18 (`^18.3.1`)
- **Build Tool:** Vite 6 (`^6.3.5`)
- **Language:** JavaScript (ES Modules / JSX)
- **Routing:** React Router DOM v6 (`^6.30.6`)
- **HTTP Client:** Axios (`^1.21.1`)
- **Icons:** Lucide React (`^1.84.0`)
- **Notifications:** React Hot Toast (`^2.6.1`)
- **Styling:** Modular CSS with CSS Custom Properties (`variables.css`, `global.css`, `customer.css`, `admin.css`)
- **Linting:** ESLint 9 with `eslint-plugin-react-hooks` & `eslint-plugin-react-refresh`

---

## Project Architecture

The application follows a layered frontend architecture:

1. **API Layer (`src/api/`):** Central Axios client (`axiosInstance.js`), Swagger path constants (`endpoints.js`), and `ResponseCode === 200` / HTTP error normalization (`responseHandler.js`).
2. **Service Layer (`src/services/`):** One service module per Swagger domain (`authService`, `menuCategoryService`, `menuService`, `teamService`, `testimonialService`, `openingHourService`, `reservationService`, `contactService`).
3. **State & Hooks (`src/context/`, `src/hooks/`):** Integration-ready `AuthContext` (`useAuth`) and unmount/race-safe `useFetch` hook keeping API calls decoupled from presentation components.
4. **Routing & Layouts (`src/routes/`, `src/layouts/`):** `AppRoutes` separates public routes (`CustomerLayout`) from admin routes (`ProtectedRoute` + `AdminLayout`).
5. **UI Components (`src/components/`):** Shared primitives (`common/`), customer sections (`customer/`), and admin modals/cards (`admin/`).
6. **Utilities (`src/utils/`):** Form validators, currency/date formatters, Base64 file encoder, backend image URL resolver, and local presentation image resolver for menu/category visuals.

---

## Folder Structure

```text
frontend/
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── vite.svg
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── api/
    │   ├── axiosInstance.js
    │   ├── endpoints.js
    │   └── responseHandler.js
    ├── assets/
    │   └── images/                  # Local presentation photos for menu & categories
    ├── components/
    │   ├── admin/
    │   │   ├── CategoryFormModal.jsx
    │   │   ├── DetailViewModal.jsx
    │   │   ├── MenuFormModal.jsx
    │   │   ├── OpeningHourFormModal.jsx
    │   │   ├── StatCard.jsx
    │   │   ├── TeamFormModal.jsx
    │   │   └── TestimonialFormModal.jsx
    │   ├── common/
    │   │   ├── Avatar.jsx
    │   │   ├── Badge.jsx
    │   │   ├── ConfirmDialog.jsx
    │   │   ├── DataTable.jsx
    │   │   ├── EmptyState.jsx
    │   │   ├── ErrorMessage.jsx
    │   │   ├── ImageUpload.jsx
    │   │   ├── LoadingSpinner.jsx
    │   │   ├── Modal.jsx
    │   │   └── SectionHeading.jsx
    │   └── customer/
    │       ├── CategoryFilter.jsx
    │       ├── Footer.jsx
    │       ├── MenuCard.jsx
    │       ├── Navbar.jsx
    │       ├── OpeningHours.jsx
    │       ├── TeamCard.jsx
    │       └── TestimonialCard.jsx
    ├── context/
    │   └── AuthContext.jsx
    ├── hooks/
    │   ├── useAuth.js
    │   └── useFetch.js
    ├── layouts/
    │   ├── AdminLayout.jsx
    │   └── CustomerLayout.jsx
    ├── pages/
    │   ├── admin/
    │   │   ├── CategoryManagementPage.jsx
    │   │   ├── ContactMessagesPage.jsx
    │   │   ├── DashboardPage.jsx
    │   │   ├── MenuManagementPage.jsx
    │   │   ├── OpeningHoursPage.jsx
    │   │   ├── ReservationsPage.jsx
    │   │   ├── TeamManagementPage.jsx
    │   │   └── TestimonialManagementPage.jsx
    │   ├── auth/                    # Reserved for future login page integration
    │   └── customer/
    │       ├── AboutPage.jsx
    │       ├── ContactPage.jsx
    │       ├── HomePage.jsx
    │       ├── MenuPage.jsx
    │       └── ReservationPage.jsx
    ├── routes/
    │   ├── AppRoutes.jsx
    │   └── ProtectedRoute.jsx
    ├── services/
    │   ├── authService.js
    │   ├── contactService.js
    │   ├── menuCategoryService.js
    │   ├── menuService.js
    │   ├── openingHourService.js
    │   ├── reservationService.js
    │   ├── teamService.js
    │   └── testimonialService.js
    ├── styles/
    │   ├── admin.css
    │   ├── customer.css
    │   ├── global.css
    │   └── variables.css
    └── utils/
        ├── fileToBase64.js
        ├── formatCurrency.js
        ├── formatDate.js
        ├── presentationImages.js
        ├── resolveImageUrl.js
        └── validators.js
```

---

## Customer Website Modules

| Route | Component | Description |
| :--- | :--- | :--- |
| `/` | `HomePage.jsx` | Editorial hero, image-based category showcase, featured active menu cards, café story & opening hours, team preview, guest testimonials, and reservation CTA |
| `/menu` | `MenuPage.jsx` | Editorial intro banner (*"A Taste of Scalino"*), image-based `CategoryFilter` synced with `?category=`, search input, and photo-rich `MenuCard` grid |
| `/about` | `AboutPage.jsx` | Café heritage story, live opening hours, complete team showcase, and guest testimonials |
| `/reservation` | `ReservationPage.jsx` | Validated table reservation form (`FullName`, `PhoneNo`, `Date`, `Time`, `BookingCount`, `Comment`) + live opening hours |
| `/contact` | `ContactPage.jsx` | Validated contact form (`Name`, `Email`, `Message`) + live opening hours |

---

## Admin Panel Modules

| Route | Component | Capabilities |
| :--- | :--- | :--- |
| `/admin` | `DashboardPage.jsx` | Live count KPIs across all 6 resources, recent reservations, and recent contact messages |
| `/admin/categories` | `CategoryManagementPage.jsx` | Search, priority-sorted list, create, edit, and delete menu categories |
| `/admin/menus` | `MenuManagementPage.jsx` | Search, category filter, price/offer/tag/active status display, create, edit, and delete menu items |
| `/admin/team` | `TeamManagementPage.jsx` | Search, avatar previews, create, edit, and delete team members with Base64 photo upload |
| `/admin/testimonials` | `TestimonialManagementPage.jsx` | Search, guest avatars, rating badges, create, edit, and delete testimonials with Base64 photo upload |
| `/admin/opening-hours` | `OpeningHoursPage.jsx` | View weekly schedule, open/closed badges, create, edit, and delete with time-range validation |
| `/admin/reservations` | `ReservationsPage.jsx` | Search bookings, inspect full details (`DetailViewModal`), and delete with confirmation |
| `/admin/messages` | `ContactMessagesPage.jsx` | Search messages, inspect full details (`DetailViewModal`), and delete with confirmation |

---

## API Integration & Endpoints

- **Base URL:** `VITE_API_BASE_URL` (`https://mockapi.scalinotechnologies.com/api/v1`)
- **Swagger UI:** `https://mockapi.scalinotechnologies.com/swagger/ui/index`
- **Response Contract:** Every endpoint returns HTTP `200` with `{ ResponseCode, Message, Response }`. The Axios response interceptor and `validateApiResponse` in `src/api/responseHandler.js` verify `ResponseCode === 200` before resolving data and normalize HTTP/network failures into `ApiError`.

### Implemented Services & Swagger Endpoints

#### Authentication Lookup (`authService.js`)
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/auth/getNames` | Retrieve staff/user name list |
| `GET` | `/auth/getUnits` | Retrieve measurement units |

#### Menu Categories (`menuCategoryService.js`)
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/menu/getMenuCategories` | Fetch all menu categories |
| `GET` | `/menu/getMenuCategoryById?id={id}` | Fetch single category by ID |
| `POST` | `/menu/insertMenuCategory` | Create category (`Name`, `SubText`, `Priority`) |
| `PUT` | `/menu/updateMenuCategory` | Update category (`Id`, `Name`, `SubText`, `Priority`) |
| `DELETE` | `/menu/deleteMenuCategory/{id}` | Delete category by ID |

#### Menu Items (`menuService.js`)
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/menu/getMenus` | Fetch all menu items |
| `GET` | `/menu/getMenuById?id={id}` | Fetch single menu item by ID |
| `POST` | `/menu/insertMenu` | Create menu item (`CategoryId`, `Name`, `Description`, `Price`, `OfferPrice`, `TagName`, `IsActive`) |
| `PUT` | `/menu/updateMenu` | Update menu item (`Id`, `CategoryId`, `Name`, `Description`, `Price`, `OfferPrice`, `TagName`, `IsActive`) |
| `DELETE` | `/menu/deleteMenu/{id}` | Delete menu item by ID |

#### Team (`teamService.js`)
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/cafe/getTeams` | Fetch all team members |
| `GET` | `/cafe/getTeamById?id={id}` | Fetch single team member by ID |
| `POST` | `/cafe/insertTeam` | Create team member (`Name`, `Designation`, `SubText`, `Base64Image`, `ImageFileName`, `ExistingImagePath`) |
| `PUT` | `/cafe/updateTeam` | Update team member (`Id` + `TeamModel` fields) |
| `DELETE` | `/cafe/deleteTeam/{id}` | Delete team member by ID |

#### Testimonials (`testimonialService.js`)
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/cafe/getTestimonials` | Fetch all testimonials |
| `GET` | `/cafe/getTestimonialById?id={id}` | Fetch single testimonial by ID |
| `POST` | `/cafe/insertTestimonial` | Create testimonial (`CustomerName`, `Description`, `Rating`, `Base64CustomerImage`, `CustomerImageFileName`, `CustomerExistingImagePath`) |
| `PUT` | `/cafe/updateTestimonial` | Update testimonial (`Id` + `TestimonialModel` fields) |
| `DELETE` | `/cafe/deleteTestimonial/{id}` | Delete testimonial by ID |

#### Opening Hours (`openingHourService.js`)
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/cafe/getOpeningHours` | Fetch opening schedule entries |
| `GET` | `/cafe/getOpeningHourById?id={id}` | Fetch single schedule entry by ID |
| `POST` | `/cafe/insertOpeningHour` | Create schedule (`DayRange`, `TimeRange`, `IsClosed`) |
| `PUT` | `/cafe/updateOpeningHour` | Update schedule (`Id`, `DayRange`, `TimeRange`, `IsClosed`) |
| `DELETE` | `/cafe/deleteOpeningHour/{id}` | Delete schedule entry by ID |

#### Reservations (`reservationService.js`)
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/cafe/getReservation` | Fetch all reservations |
| `GET` | `/cafe/getReservationById?id={id}` | Fetch single reservation by ID |
| `POST` | `/cafe/insertReservation` | Create reservation (`FullName`, `PhoneNo`, `Time`, `Date`, `BookingCount`, `Comment`, `CreatedOn`) |
| `DELETE` | `/cafe/deleteReservation/{id}` | Delete reservation by ID |

#### Contact Us (`contactService.js`)
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/cafe/getContactUs` | Fetch all contact messages |
| `GET` | `/cafe/getContactUsById?id={id}` | Fetch single contact message by ID |
| `POST` | `/cafe/insertContactUs` | Create contact inquiry (`Name`, `Email`, `Message`, `IsViewed`, `CreatedOn`) |
| `DELETE` | `/cafe/deleteContactUs/{id}` | Delete contact message by ID |

---

## Environment Configuration

Copy `.env.example` to `.env` inside `frontend/`:

```env
VITE_API_BASE_URL=https://mockapi.scalinotechnologies.com/api/v1
VITE_SERVER_ORIGIN=https://mockapi.scalinotechnologies.com
```

- `VITE_API_BASE_URL`: Base URL consumed by `axiosInstance.js`.
- `VITE_SERVER_ORIGIN`: Origin used by `resolveImageUrl.js` to resolve relative paths returned in `ImagePath` and `CustomerImagePath`.

---

## Installation & Running Locally

All commands run from the `frontend/` directory:

```bash
cd frontend
npm install
```

### Development Server
```bash
npm run dev
```
*(On Windows PowerShell if script execution policy blocks `npm.ps1`, use `npm.cmd run dev`.)*

### Linting
```bash
npm run lint
```

### Production Build & Preview
```bash
npm run build
npm run preview
```

---

## Authentication Note & Known Limitations

1. **Admin Authentication:** The documented Swagger API does not provide login, registration, credential verification, or JWT/token endpoints (the `Auth` tag only documents `GET /auth/getNames` and `GET /auth/getUnits`). Per project rules, no fake authentication, hardcoded credentials, or `localStorage` auth bypasses were invented. `AuthContext` (`isAuthConfigured = false`) and `ProtectedRoute` are wired and ready to enforce login as soon as an authentication endpoint is specified.
2. **Menu & Category Images:** `MenuModel` and `MenuCategoryModel` in Swagger do not include image upload/path properties. Customer menu and category cards use local frontend presentation photographs (`src/assets/images/` via `src/utils/presentationImages.js`) without inventing backend fields.
3. **Read-Only Submissions:** Swagger provides `GET`, `POST`, and `DELETE` endpoints for Reservations and Contact Us (no `PUT` status-update endpoints), so admin views support inspection and deletion without inventing update endpoints.
