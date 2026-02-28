# 🏠 Hostel Complaint Management System

A full-stack web application that allows hostel students to raise complaints for hostel-related issues. The warden is notified of complaints, can update their status, and students can track the progress in real time.

---

## 📸 Features

### Student
- Register & Login with JWT Authentication
- Raise complaints with title, description, category, and priority
- View all personal complaints with status tracking
- View detailed complaint with full status timeline history

### Warden
- Secure login with role-based access
- View all complaints with filters (by status, by category)
- Update complaint status with remarks
- Analytics dashboard with charts (complaints by status & category)
- Summary cards showing total, pending, in-progress, resolved, rejected counts

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| Spring Boot 4.x | REST API Framework |
| Spring Security | Authentication & Authorization |
| JWT (jjwt 0.12.6) | Token-based Authentication |
| Spring Data JPA | Database ORM |
| Hibernate | ORM Implementation |
| MySQL | Relational Database |
| Lombok | Boilerplate Reduction |
| Springdoc OpenAPI | Swagger API Documentation |
| Maven | Build Tool |

### Frontend
| Technology | Purpose |
|---|---|
| React 18 | UI Framework |
| Vite | Build Tool & Dev Server |
| React Router DOM | Client-side Routing |
| Axios | HTTP Client |
| Recharts | Analytics Charts |
| jwt-decode | JWT Token Decoding |
| CSS Variables | Design System / Theming |

---

## 📁 Project Structure

```
Hostel-Complaint-System/
├── backend/
│   └── src/main/java/com/example/cs/
│       ├── config/
│       │   ├── SecurityConfig.java
│       │   ├── SwaggerConfig.java
│       │   └── JwtConfig.java
│       ├── controller/
│       │   ├── AuthController.java
│       │   ├── ComplaintController.java
│       │   └── AnalyticsController.java
│       ├── dto/
│       │   ├── AuthResponse.java
│       │   ├── LoginRequest.java
│       │   ├── RegisterRequest.java
│       │   ├── ComplaintRequest.java
│       │   └── StatusUpdateRequest.java
│       ├── exception/
│       │   ├── GlobalExceptionHandler.java
│       │   └── ResourceNotFoundException.java
│       ├── model/
│       │   ├── User.java
│       │   ├── Complaint.java
│       │   └── ComplaintHistory.java
│       ├── repository/
│       │   ├── UserRepository.java
│       │   ├── ComplaintRepository.java
│       │   └── ComplaintHistoryRepository.java
│       ├── security/
│       │   ├── JwtUtil.java
│       │   ├── JwtFilter.java
│       │   └── UserDetailsServiceImpl.java
│       └── service/
│           ├── AuthService.java
│           ├── ComplaintService.java
│           └── AnalyticsService.java
│
└── frontend/
    └── src/
        ├── api/
        │   └── axios.js
        ├── context/
        │   └── AuthContext.jsx
        ├── components/
        │   ├── Navbar.jsx
        │   └── Navbar.css
        ├── pages/
        │   ├── auth/
        │   │   ├── Login.jsx
        │   │   ├── Register.jsx
        │   │   └── Auth.css
        │   ├── student/
        │   │   ├── StudentDashboard.jsx
        │   │   ├── RaiseComplaint.jsx
        │   │   ├── MyComplaints.jsx
        │   │   ├── ComplaintDetail.jsx
        │   │   └── Student.css
        │   └── warden/
        │       ├── WardenDashboard.jsx
        │       ├── WardenComplaints.jsx
        │       ├── WardenComplaintDetail.jsx
        │       └── Warden.css
        ├── routes/
        │   └── ProtectedRoute.jsx
        ├── utils/
        │   └── auth.js
        ├── App.jsx
        ├── main.jsx
        └── index.css
```

---

## 🗄️ Database Schema

### users
| Column | Type | Description |
|---|---|---|
| id | BIGINT PK | Auto increment |
| name | VARCHAR(100) | Full name |
| email | VARCHAR(100) | Unique email |
| password | VARCHAR(255) | BCrypt hashed |
| role | ENUM | STUDENT / WARDEN |
| room_number | VARCHAR(20) | Student's room |
| phone | VARCHAR(15) | Contact number |
| created_at | TIMESTAMP | Auto set |

### complaints
| Column | Type | Description |
|---|---|---|
| id | BIGINT PK | Auto increment |
| student_id | BIGINT FK | → users.id |
| title | VARCHAR(200) | Complaint title |
| description | TEXT | Detailed description |
| category | ENUM | PLUMBING, ELECTRICAL, CLEANING, WIFI, FURNITURE, MESS, SECURITY, OTHER |
| status | ENUM | PENDING, IN_PROGRESS, RESOLVED, REJECTED |
| priority | ENUM | LOW, MEDIUM, HIGH |
| warden_remark | TEXT | Warden's note |
| created_at | TIMESTAMP | Auto set |
| updated_at | TIMESTAMP | Auto updated |

### complaint_history
| Column | Type | Description |
|---|---|---|
| id | BIGINT PK | Auto increment |
| complaint_id | BIGINT FK | → complaints.id |
| changed_by | BIGINT FK | → users.id |
| old_status | VARCHAR(50) | Previous status |
| new_status | VARCHAR(50) | Updated status |
| remark | TEXT | Change note |
| changed_at | TIMESTAMP | Auto set |

---

## 🚀 Getting Started

### Prerequisites
- Java 21+
- Node.js 18+
- MySQL 8+
- Maven

---

### Backend Setup

**1. Clone the repository**
```bash
git clone https://github.com/your-username/hostel-complaint-system.git
cd hostel-complaint-system/backend
```

**2. Create MySQL database**
```sql
CREATE DATABASE hostel_complaints;
```

**3. Configure `application.properties`**
```properties
server.port=8080

spring.datasource.url=jdbc:mysql://localhost:3306/hostel_complaints
spring.datasource.username=root
spring.datasource.password=your_password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect

app.jwt.secret=your_jwt_secret_key_here
app.jwt.expiration=86400000
```

**4. Run the backend**
```bash
mvn spring-boot:run
```

Backend runs on: `http://localhost:8080`

---

### Frontend Setup

**1. Navigate to frontend**
```bash
cd ../frontend
```

**2. Install dependencies**
```bash
npm install
```

**3. Start the dev server**
```bash
npm run dev
```

Frontend runs on: `http://localhost:5173`

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register student or warden |
| POST | `/api/auth/login` | Public | Login and get JWT token |

### Complaints
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/complaints` | Student | Raise a new complaint |
| GET | `/api/complaints/my` | Student | Get own complaints |
| GET | `/api/complaints/{id}` | Both | Get complaint by ID |
| GET | `/api/complaints/{id}/history` | Both | Get complaint status history |
| GET | `/api/complaints` | Warden | Get all complaints |
| PATCH | `/api/complaints/{id}/status` | Warden | Update complaint status |

### Analytics
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/analytics/summary` | Warden | Overall summary counts |
| GET | `/api/analytics/by-status` | Warden | Complaints grouped by status |
| GET | `/api/analytics/by-category` | Warden | Complaints grouped by category |

---

## 📖 Swagger API Documentation

Once the backend is running, visit:

```
http://localhost:8080/swagger-ui/index.html
```

To test protected endpoints:
1. Call `POST /api/auth/login`
2. Copy the token from the response
3. Click the **Authorize 🔒** button
4. Paste the token and click **Authorize**
5. All endpoints will now send the token automatically

---

## 🔐 Authentication Flow

```
User Login → JWT Token Generated → Stored in localStorage
     ↓
Every API Request → Token sent in Authorization header
     ↓
JwtFilter validates token → Extracts role
     ↓
Spring Security checks role → Allows or blocks request
```

---

## 🎨 UI Design

- **Theme**: Dark mode
- **Design**: Modern clean cards with shadows
- **Fonts**: Syne (headings) + DM Sans (body)
- **Colors**: Purple accent (`#6c63ff`) on dark backgrounds
- **Charts**: Recharts PieChart + BarChart for analytics

---

## 📊 Complaint Status Lifecycle

```
[PENDING] ──► [IN_PROGRESS] ──► [RESOLVED]
    │
    └──────────────────────────► [REJECTED]
```

Every status change is logged in `complaint_history` for the full timeline view.

---

## 👨‍💻 Developer

Built with ❤️ using Spring Boot + React

---

## 📄 License

This project is open source and available for educational purpose
