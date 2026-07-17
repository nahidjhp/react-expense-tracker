# مانی‌گرام — اپلیکیشن مدیریت هزینه‌ها (Expense Tracker)

پروژه React با استفاده از **Context API** برای مدیریت وضعیت سراسری و **LocalStorage** برای حفظ داده‌ها پس از رفرش صفحه. استایل‌دهی با **Tailwind CSS**.

## اجرای پروژه

```bash
npm install
npm run dev
```

سپس آدرس نمایش داده‌شده در ترمینال (معمولاً `http://localhost:5173`) را در مرورگر باز کنید.

برای build نسخه نهایی:

```bash
npm run build
npm run preview
```

## ساختار پروژه

```
src/
  context/
    AuthContext.jsx     -> ثبت‌نام، ورود و خروج کاربر (LocalStorage)
    DataContext.jsx      -> مدیریت سراسری تراکنش‌ها، کیف پول‌ها، دسته‌بندی‌ها و یادآوری‌ها
  components/
    AuthScreen.jsx        -> صفحه ورود/ثبت‌نام
    AppShell.jsx           -> چیدمان اصلی + نویگیشن
    Dashboard.jsx           -> داشبورد و خلاصه وضعیت مالی
    PieReport.jsx / LineReport.jsx -> نمودارهای دایره‌ای و خطی (Chart.js)
    TransactionForm.jsx     -> فرم افزودن تراکنش
    TransactionsPage.jsx    -> لیست، جستجو و فیلتر تراکنش‌ها
    CategoriesPage.jsx      -> مدیریت دسته‌بندی‌ها
    WalletsPage.jsx          -> مدیریت چند کیف پول و انتقال وجه
    RemindersPage.jsx        -> یادآوری هزینه‌های دوره‌ای
    ImportExportPage.jsx     -> خروجی CSV/PDF و درون‌ریزی CSV
    ProfilePage.jsx           -> اطلاعات کاربر و خروج از حساب
  data/defaults.js            -> دسته‌بندی‌ها و کیف پول پیش‌فرض
  utils/storage.js            -> توابع کمکی LocalStorage
```

## ویژگی‌های پیاده‌سازی‌شده

- ثبت هزینه/درآمد با عنوان، مبلغ، تاریخ و دسته‌بندی
- دسته‌بندی تراکنش‌ها + افزودن دسته‌بندی سفارشی
- نمودار دایره‌ای (تحلیل هزینه بر اساس دسته‌بندی)
- نمودار خطی (روند درآمد/هزینه در ۶ ماه اخیر)
- مدیریت وضعیت با Context API و ذخیره‌سازی در LocalStorage
- ثبت‌نام / ورود کاربر
- جستجو و فیلتر تراکنش‌ها (عنوان/مبلغ، بازه زمانی، دسته‌بندی)
- یادآوری هزینه‌های دوره‌ای (هفتگی/ماهانه)
- مدیریت چند کیف پول + انتقال بین کیف پول‌ها
- خروجی CSV و PDF (چاپ مرورگر) + درون‌ریزی CSV
- طراحی واکنش‌گرا با Tailwind CSS
