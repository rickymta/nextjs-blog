# Next.js Personal Blog

Một ứng dụng blog cá nhân được xây dựng với Next.js, Redux Toolkit, Material-UI, PostgreSQL, và nhiều tính năng nâng cao khác.

## 🚀 Tính năng

### 🔐 Xác thực & Phân quyền
- Đăng ký, đăng nhập, đăng xuất
- JWT access token và refresh token
- Phân quyền RBAC (Admin, Moderator, User)
- Xác thực người dùng mới cần phê duyệt

### 🎨 Giao diện & Trải nghiệm
- Dark mode/Light mode (mặc định dark mode)
- Chế độ đọc sách cho bài viết
- Giao diện admin dashboard cho cả user và admin
- Responsive design với Material-UI
- Menu sidebar layout

### 📝 Quản lý nội dung
- Tạo và chỉnh sửa bài viết với Tiptap editor
- Phân loại bài viết theo categories
- Hệ thống kiểm duyệt bài viết
- Upload và quản lý hình ảnh

### 💬 Hệ thống tương tác
- Bình luận 2 cấp (comment và reply)
- Thông báo khi có reply
- Follow tác giả và danh mục yêu thích
- Hệ thống thông báo real-time

### ⚡ Tính năng nâng cao
- Rate limiting cho bài viết và comment
- Thông báo Telegram cho admin
- Tối ưu hóa SEO
- Caching và performance

## 🛠️ Công nghệ sử dụng

- **Frontend & Backend**: Next.js 15 với App Router
- **State Management**: Redux Toolkit
- **UI Framework**: Material-UI (MUI)
- **Database**: PostgreSQL với Prisma ORM
- **Authentication**: JWT tokens
- **Rich Text Editor**: Tiptap
- **Styling**: Tailwind CSS + MUI
- **Language**: TypeScript

## 📋 Yêu cầu hệ thống

- Node.js 18.17 trở lên
- PostgreSQL 12 trở lên
- npm hoặc yarn

## 🚀 Cài đặt và chạy

### 1. Clone repository

```bash
git clone <repository-url>
cd 09.next-blog
```

### 2. Cài đặt dependencies

```bash
npm install
```

### 3. Thiết lập database

Tạo database PostgreSQL và cập nhật connection string trong file `.env.local`:

```bash
cp .env.example .env.local
```

Chỉnh sửa `.env.local`:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/nextblog?schema=public"
JWT_SECRET="your-jwt-secret-key"
JWT_REFRESH_SECRET="your-jwt-refresh-secret-key"
NEXTAUTH_SECRET="your-nextauth-secret-key"
NEXTAUTH_URL="http://localhost:3000"
MAX_POSTS_PER_DAY=5
MAX_COMMENTS_PER_HOUR=10
TELEGRAM_BOT_TOKEN="your-telegram-bot-token"
TELEGRAM_CHAT_ID="your-telegram-chat-id"
```

### 4. Khởi tạo database

```bash
npm run db:push
npm run db:generate
```

### 5. Chạy ứng dụng

```bash
npm run dev
```

Ứng dụng sẽ chạy tại `http://localhost:3000`

## 📱 Các trang chính

- **Trang chủ**: `/` - Trang chủ với các liên kết chính
- **Đăng nhập**: `/auth/login`
- **Đăng ký**: `/auth/register`
- **Dashboard người dùng**: `/dashboard`
- **Admin panel**: `/admin`
- **Danh sách bài viết**: `/posts`
- **Chi tiết bài viết**: `/posts/[slug]`

## 🔧 Scripts có sẵn

```bash
npm run dev          # Chạy development server
npm run build        # Build production
npm run start        # Chạy production server
npm run lint         # Kiểm tra linting
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema to database
npm run db:migrate   # Run migrations
npm run db:studio    # Mở Prisma Studio
```

## 📊 Cấu trúc dự án

```
src/
├── app/                 # Next.js App Router
│   ├── api/            # API routes
│   ├── auth/           # Authentication pages
│   ├── dashboard/      # User dashboard
│   ├── admin/          # Admin panel
│   └── posts/          # Blog posts pages
├── components/         # React components
│   ├── layout/         # Layout components
│   └── providers/      # Context providers
├── lib/               # Utility libraries
│   ├── auth.ts        # Authentication utilities
│   ├── prisma.ts      # Database client
│   ├── utils.ts       # General utilities
│   ├── rateLimit.ts   # Rate limiting
│   └── telegram.ts    # Telegram notifications
└── store/             # Redux store
    └── slices/        # Redux slices
```

## 🔒 Bảo mật

- JWT tokens với expiration time
- Password hashing với bcrypt
- Rate limiting cho API endpoints
- Input validation và sanitization
- CORS configuration
- Secure cookies cho refresh tokens

## 🌐 Environment Variables

Xem file `.env.example` để biết các biến môi trường cần thiết.

## 🤝 Đóng góp

1. Fork project
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Tạo Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Liên hệ

Project Link: [https://github.com/yourusername/09.next-blog](https://github.com/yourusername/09.next-blog)