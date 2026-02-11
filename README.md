# Simple Next.js Blog Starter

یک پروژه شروع سریع برای وبلاگ با Next.js (App Router) + PostgreSQL + Prisma + Tiptap.

## امکانات فعلی

- صفحه اصلی وبلاگ با لیست پست‌ها
- صفحه تکی پست با:
  - لایک
  - ثبت نظر
  - نمایش نظرات تایید‌شده
  - نمایش پست‌های مرتبط
- پیشخوان مدیریت:
  - ایجاد پست جدید با Tiptap (`dir="auto"`)
  - تایید نظرات قبل از نمایش عمومی

## راه‌اندازی

1. نصب پکیج‌ها:

```bash
npm install
```

2. ساخت فایل env:

```bash
cp .env.example .env
```

3. اجرای migration و ساخت Prisma Client:

```bash
npx prisma migrate dev --name init
npx prisma generate
```

4. اجرای پروژه:

```bash
npm run dev
```

## مدل دیتا

- `Post`: پست با slug یکتا، تگ‌ها، محتوای HTML، رابطه با نظرات/لایک/پست مرتبط
- `Comment`: کامنت با `isApproved`
- `Like`: هر لایک یک رکورد جداگانه

