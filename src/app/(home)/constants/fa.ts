const fa = {
  meta: {
    title: "جستجوی بلیط قطار | مستر بلیط",
    description: "جست‌ و جوی گزینه‌های قابل رزرو قطار در محیط تست مستربلیط",
  },
  train: "قطار",
  swap: "جابه‌جایی مبدأ و مقصد",
  origin: "مبدأ",
  destination: "مقصد",
  date: "تاریخ",
  search: "جست‌وجو",
  currency: "تومان",
  clockUnknown: "—",
  theme: {
    dark: "حالت تیره",
    light: "حالت روشن",
  },
  results: {
    idle: "هنوز جست‌ و جویی انجام نشده.",
    errorTitle: "نتایج را نگرفتیم",
    emptyTitle: "گزینه قابل رزروی نیست",
    sort: "مرتب‌سازی",
    sortDefault: "پیش‌فرض",
    sortPrice: "ارزان‌ترین",
    afterNoon: "حرکت از ساعت ۱۲ به بعد",
    filterEmpty:
      "با این فیلتر گزینه‌ای نمی‌ماند. فیلتر روی همین نتایج است و درخواست تازه‌ای نمی‌رود.",
    loading: (route: string) => `در حال دریافت نتایج ${route}`,
    errorBody: (route: string) =>
      `دریافت ${route} ناموفق بود. می‌توانید دوباره جست‌وجو کنید.`,
    emptyBody: (route: string) => `برای ${route} کلاسی با ظرفیت خالی برنگشت.`,
    route: (from: string, to: string, date: string) =>
      `${from} به ${to}، ${date}`,
    count: (count: string) => `${count} گزینه`,
    countFiltered: (visible: string, total: string) =>
      `${visible} از ${total} گزینه`,
  },
};

export default fa;
