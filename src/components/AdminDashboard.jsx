import { useState } from 'react';
import {
  CalendarCheck,
  UtensilsCrossed,
  MessageSquare,
  Tag,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  ArrowLeft,
  RotateCcw,
  Check,
  X,
  Upload,
  Phone,
  Mail,
  Globe,
  Menu,
} from 'lucide-react';

const ADMIN_TEXT = {
  en: {
    brandTitle: 'Aroma Manager',
    brandSub: 'Admin Control Panel',
    tabs: {
      reservations: 'Reservations',
      menu: 'Menu Items',
      reviews: 'Reviews',
      discount: 'Special Discount',
    },
    viewSite: 'View Live Site',
    reset: 'Reset',
    logout: 'Logout',
    resTitle: 'Table Reservations',
    resSub: 'Review incoming table requests and update booking status.',
    resEmpty: 'No reservations yet. Submit one from the public site to see it appear here.',
    phone: 'Phone',
    email: 'Email',
    notProvided: 'Not provided',
    guests: 'Guests',
    date: 'Date',
    time: 'Time',
    note: 'Note',
    confirm: 'Confirm',
    cancel: 'Cancel',
    remove: 'Remove',
    statusLabels: { Confirmed: 'Confirmed', Pending: 'Pending', Cancelled: 'Cancelled' },
    menuTitle: 'Menu Manager (ETB)',
    menuSub: 'Add, edit, or remove dishes — changes update the live website immediately.',
    addFood: 'Add New Food',
    editDish: 'Edit Dish',
    addDish: 'Add New Food Item',
    nameEn: 'Food Name (English) *',
    nameAm: 'Food Name (Amharic)',
    priceLabel: 'Price (ETB) *',
    catEn: 'Category (English)',
    badgeEn: 'Badge (Optional)',
    imageLabel: 'Dish Image (Upload)',
    uploadBtn: 'Upload Image',
    removeImage: 'Remove Image',
    noImage: 'No image selected',
    descEn: 'Description (English)',
    descAm: 'Description (Amharic)',
    saveChanges: 'Save Changes',
    addDishBtn: 'Add Dish',
    edit: 'Edit',
    delete: 'Delete',
    revTitle: 'Guest Reviews & Recommendations',
    revSub: 'Edit or remove guest comments shown on the public Testimonials section.',
    save: 'Save',
    discTitle: 'Post Special Discount Banner',
    discSub: 'Publish a promotional discount banner across the top of the Aroma website.',
    discToggle: 'Show Special Discount Banner on Website',
    discPercent: 'Discount %',
    discCode: 'Promo Code (Optional)',
    discMsg: 'Discount Message',
    discSaved: 'Special discount banner updated on the live website!',
    discSaveBtn: 'Save & Publish Discount',
  },
  am: {
    brandTitle: 'የአሮማ አስተዳዳሪ',
    brandSub: 'የአስተዳደር መቆጣጠሪያ',
    tabs: {
      reservations: 'ቦታ ማስያዣዎች',
      menu: 'ምግብ Add / Remove',
      reviews: 'አስተያየቶች',
      discount: 'ልዩ ቅናሽ',
    },
    viewSite: 'ዋናውን ገጽ ይመልከቱ',
    reset: 'ዳግም አስጀምር',
    logout: 'ውጣ',
    resTitle: 'የጠረጴዛ ቦታ ማስያዣዎች',
    resSub: 'የደረሱ የጠረጴዛ ጥያቄዎችን ይገምግሙ እና ሁኔታቸውን ያዘምኑ።',
    resEmpty: 'እስካሁን ምንም ቦታ ማስያዣ የለም።',
    phone: 'ስልክ',
    email: 'ኢሜይል',
    notProvided: 'አልተሰጠም',
    guests: 'እንግዶች',
    date: 'ቀን',
    time: 'ሰዓት',
    note: 'ማስታወሻ',
    confirm: 'አረጋግጥ',
    cancel: 'ሰርዝ',
    remove: 'አስወግድ',
    statusLabels: { Confirmed: 'የተረጋገጠ', Pending: 'በመጠባበቅ ላይ', Cancelled: 'የተሰረዘ' },
    menuTitle: 'ምግብ አስተዳደር (ብር)',
    menuSub: 'ምግቦችን ይጨምሩ፣ ያስተካክሉ ወይም ይሰርዙ — ለውጦች ወዲያውኑ በገጹ ላይ ይታያሉ።',
    addFood: 'አዲስ ምግብ ጨምር',
    editDish: 'ምግብ አስተካክል',
    addDish: 'አዲስ ምግብ መዝግብ',
    nameEn: 'የምግብ ስም (እንግሊዝኛ) *',
    nameAm: 'የምግብ ስም (አማርኛ)',
    priceLabel: 'ዋጋ (ብር) *',
    catEn: 'ምድብ (እንግሊዝኛ)',
    badgeEn: 'መለያ (አማራጭ)',
    imageLabel: 'የምግብ ፎቶ (ይጫኑ)',
    uploadBtn: 'ፎቶ ጫን',
    removeImage: 'ፎቶ አስወግድ',
    noImage: 'ፎቶ አልተመረጠም',
    descEn: 'መግለጫ (እንግሊዝኛ)',
    descAm: 'መግለጫ (አማርኛ)',
    saveChanges: 'ለውጦችን አስቀምጥ',
    addDishBtn: 'ምግብ ጨምር',
    edit: 'አስተካክል',
    delete: 'ሰርዝ',
    revTitle: 'የእንግዶች አስተያየቶች እና ምክሮች',
    revSub: 'በዋናው ገጽ ላይ የሚታዩ የደንበኞች አስተያየቶችን ያስተካክሉ ወይም ይሰርዙ።',
    save: 'አስቀምጥ',
    discTitle: 'ልዩ የቅናሽ ማስታወቂያ ይለጥፉ',
    discSub: 'በአሮማ ድረ-ገጽ አናት ላይ የሚታይ የማስተዋወቂያ ቅናሽ ያውጡ።',
    discToggle: 'ልዩ የቅናሽ ማስታወቂያ በገጹ ላይ ይታይ',
    discPercent: 'የቅናሽ መቶኛ (%)',
    discCode: 'የቅናሽ ኮድ (አማራጭ)',
    discMsg: 'የቅናሽ መልዕክት',
    discSaved: 'ልዩ የቅናሽ ማስታወቂያ በዋናው ገጽ ላይ ታትሟል!',
    discSaveBtn: 'ቅናሹን አስቀምጥ እና አሳትም',
  },
};

const EMPTY_DISH = {
  nameEn: '',
  nameAm: '',
  price: '',
  categoryEn: 'Signature Dish',
  categoryAm: 'ልዩ ምግብ',
  descriptionEn: '',
  descriptionAm: '',
  badgeEn: '',
  badgeAm: '',
  image: '',
};

export default function AdminDashboard({
  lang = 'en',
  onToggleLang,
  reservations,
  onUpdateReservationStatus,
  onDeleteReservation,
  menuItems,
  onAddMenuItem,
  onUpdateMenuItem,
  onDeleteMenuItem,
  reviews,
  onUpdateReview,
  onDeleteReview,
  discount,
  onSaveDiscount,
  onResetDemo,
  onExitAdmin,
}) {
  const [activeTab, setActiveTab] = useState('reservations');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const t = ADMIN_TEXT[lang] || ADMIN_TEXT.en;

  // Menu Add/Edit state
  const [editingDishId, setEditingDishId] = useState(null);
  const [dishForm, setDishForm] = useState(EMPTY_DISH);
  const [showDishForm, setShowDishForm] = useState(false);

  // Review Edit state
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [reviewDraft, setReviewDraft] = useState({ comment: '', rating: 5, dish: '' });

  // Discount state
  const [discountDraft, setDiscountDraft] = useState(discount);
  const [discountSaved, setDiscountSaved] = useState(false);

  const openAddDish = () => {
    setEditingDishId(null);
    setDishForm(EMPTY_DISH);
    setShowDishForm(true);
  };

  const openEditDish = (item) => {
    setEditingDishId(item.id);
    setDishForm({
      nameEn: item.en.name,
      nameAm: item.am.name,
      price: String(item.price),
      categoryEn: item.en.category,
      categoryAm: item.am.category,
      descriptionEn: item.en.description,
      descriptionAm: item.am.description,
      badgeEn: item.en.badge || '',
      badgeAm: item.am.badge || '',
      image: item.image,
    });
    setShowDishForm(true);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 720;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
        setDishForm((p) => ({ ...p, image: dataUrl }));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const handleSaveDish = (e) => {
    e.preventDefault();
    const numericPrice = Number(dishForm.price);
    if (!dishForm.nameEn.trim() || Number.isNaN(numericPrice) || numericPrice <= 0) return;

    const payload = {
      id: editingDishId || `dish-${Date.now()}`,
      price: numericPrice,
      image: dishForm.image,
      en: {
        name: dishForm.nameEn.trim(),
        category: dishForm.categoryEn.trim() || 'Specials',
        description: dishForm.descriptionEn.trim() || 'Freshly prepared to order at Aroma.',
        ...(dishForm.badgeEn.trim() ? { badge: dishForm.badgeEn.trim() } : {}),
      },
      am: {
        name: dishForm.nameAm.trim() || dishForm.nameEn.trim(),
        category: dishForm.categoryAm.trim() || dishForm.categoryEn.trim() || 'ልዩ ምግብ',
        description:
          dishForm.descriptionAm.trim() ||
          dishForm.descriptionEn.trim() ||
          'በአሮማ በትኩስ ግብዓቶች በትዕዛዝ የተዘጋጀ።',
        ...(dishForm.badgeAm.trim()
          ? { badge: dishForm.badgeAm.trim() }
          : dishForm.badgeEn.trim()
          ? { badge: dishForm.badgeEn.trim() }
          : {}),
      },
    };

    if (editingDishId) {
      onUpdateMenuItem(payload);
    } else {
      onAddMenuItem(payload);
    }
    setShowDishForm(false);
    setEditingDishId(null);
    setDishForm(EMPTY_DISH);
  };

  const startEditReview = (rev) => {
    setEditingReviewId(rev.id);
    setReviewDraft({ comment: rev.comment, rating: rev.rating, dish: rev.dish });
  };

  const saveEditReview = (id) => {
    onUpdateReview(id, reviewDraft);
    setEditingReviewId(null);
  };

  const handleDiscountSubmit = (e) => {
    e.preventDefault();
    onSaveDiscount({
      ...discountDraft,
      percent: Number(discountDraft.percent) || 0,
    });
    setDiscountSaved(true);
    setTimeout(() => setDiscountSaved(false), 3000);
  };

  const tabs = [
    { id: 'reservations', label: t.tabs.reservations, count: reservations.length, icon: CalendarCheck },
    { id: 'menu', label: t.tabs.menu, count: menuItems.length, icon: UtensilsCrossed },
    { id: 'reviews', label: t.tabs.reviews, count: reviews.length, icon: MessageSquare },
    { id: 'discount', label: t.tabs.discount, icon: Tag },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F7F4] text-[#333333] md:flex-row">
      {/* Left Sidebar Navigation (Desktop) & Responsive Top Bar (Mobile) */}
      <aside className="sticky top-0 z-40 flex w-full shrink-0 flex-col justify-between bg-[#333333] text-white shadow-xl md:h-screen md:w-68">
        <div>
          {/* Brand Header + Mobile Controls */}
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:px-6 md:py-5">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.jpg"
                alt="Aroma Logo"
                className="h-9 w-9 rounded-xl object-cover sm:h-10 sm:w-10"
              />
              <div>
                <h1 className="font-display text-base font-bold leading-tight text-white sm:text-lg">
                  {t.brandTitle}
                </h1>
                <p className="text-[10px] font-medium text-[#8BC53F] sm:text-[11px]">
                  {t.brandSub}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <button
                type="button"
                onClick={onToggleLang}
                aria-label="Toggle language"
                className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 text-xs font-bold text-white"
              >
                <Globe className="h-3.5 w-3.5 text-[#8BC53F]" aria-hidden="true" />
                <span>{lang === 'en' ? 'አማ' : 'EN'}</span>
              </button>
              <button
                type="button"
                onClick={() => setMobileNavOpen((prev) => !prev)}
                aria-expanded={mobileNavOpen}
                aria-label={mobileNavOpen ? 'Close admin menu' : 'Open admin menu'}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white"
              >
                {mobileNavOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Vertical Sidebar Links (always visible on md+, toggled drawer on mobile) */}
          <nav
            role="tablist"
            aria-label="Manager Sections"
            className={`${mobileNavOpen ? 'flex' : 'hidden'} flex-col gap-1.5 p-3 md:flex md:p-4`}
          >
            {tabs.map(({ id, label, count, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    setActiveTab(id);
                    setMobileNavOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition-all ${
                    active
                      ? 'bg-[#8BC53F] text-white shadow-md'
                      : 'text-white/75 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </span>
                  {typeof count === 'number' && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs ${
                        active ? 'bg-white/25 text-white' : 'bg-white/10 text-white/80'
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Actions (visible on md+, or when mobile drawer is open) */}
        <div
          className={`${
            mobileNavOpen ? 'flex' : 'hidden'
          } flex-col gap-2 border-t border-white/10 p-4 md:flex`}
        >
          <button
            type="button"
            onClick={onToggleLang}
            className="hidden cursor-pointer items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-white/20 md:inline-flex"
          >
            <Globe className="h-3.5 w-3.5 text-[#8BC53F]" aria-hidden="true" />
            {lang === 'en' ? 'አማርኛ' : 'English'}
          </button>
          <button
            type="button"
            onClick={onExitAdmin}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#8BC53F] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#74ab2c]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {t.viewSite}
          </button>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onResetDemo}
              className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-2 text-xs font-semibold text-white/85 transition-colors hover:bg-white/15"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {t.reset}
            </button>
            <button
              type="button"
              onClick={onExitAdmin}
              aria-label={t.logout}
              className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-2 text-xs font-semibold text-white/85 transition-colors hover:bg-red-500/20 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              {t.logout}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto px-4 py-8 sm:px-8 lg:px-10">

        {/* TAB 1: RESERVATIONS */}
        {activeTab === 'reservations' && (
          <section className="mt-8">
            <h2 className="font-display text-2xl font-bold text-[#333333]">
              {t.resTitle}
            </h2>
            <p className="mt-1 text-sm text-[#333333]/70">
              {t.resSub}
            </p>

            {reservations.length === 0 ? (
              <div className="mt-6 rounded-3xl border border-[#333333]/10 bg-white p-10 text-center text-sm text-[#333333]/65">
                {t.resEmpty}
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                {reservations.map((res) => (
                  <div
                    key={res.id}
                    className="flex flex-col justify-between rounded-3xl border border-[#333333]/10 bg-white p-6 shadow-sm"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-xs font-bold text-[#8BC53F]">
                            {res.confirmationCode}
                          </span>
                          <h3 className="text-lg font-bold text-[#333333]">{res.name}</h3>
                        </div>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            res.status === 'Confirmed'
                              ? 'bg-[#8BC53F]/15 text-[#5b8722]'
                              : res.status === 'Cancelled'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {t.statusLabels[res.status] || res.status}
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-1 gap-2 rounded-2xl border border-[#333333]/8 bg-[#FAFAFA] p-3.5 text-xs sm:grid-cols-2">
                        <div className="flex items-center gap-2">
                          <Phone className="h-3.5 w-3.5 shrink-0 text-[#8BC53F]" aria-hidden="true" />
                          <div>
                            <span className="block text-[10px] font-bold uppercase tracking-wider text-[#333333]/55">
                              {t.phone}
                            </span>
                            <span className="font-semibold text-[#333333]">
                              {res.phone || t.notProvided}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="h-3.5 w-3.5 shrink-0 text-[#8BC53F]" aria-hidden="true" />
                          <div className="min-w-0">
                            <span className="block text-[10px] font-bold uppercase tracking-wider text-[#333333]/55">
                              {t.email}
                            </span>
                            <span className="block truncate font-semibold text-[#333333]">
                              {res.email || t.notProvided}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold text-[#333333]/80">
                        <span className="rounded-lg bg-[#FAFAFA] px-3 py-1.5">
                          {t.guests}: {res.guests}
                        </span>
                        <span className="rounded-lg bg-[#FAFAFA] px-3 py-1.5">
                          {t.date}: {res.date || 'Today'}
                        </span>
                        <span className="rounded-lg bg-[#FAFAFA] px-3 py-1.5">
                          {t.time}: {res.time}
                        </span>
                      </div>

                      {res.notes && (
                        <p className="mt-3 rounded-xl bg-[#FAFAFA] p-3 text-xs text-[#333333]/75">
                          {t.note}: {res.notes}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#333333]/8 pt-4">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => onUpdateReservationStatus(res.id, 'Confirmed')}
                          className="cursor-pointer rounded-full bg-[#8BC53F]/15 px-3 py-1.5 text-xs font-bold text-[#5b8722] hover:bg-[#8BC53F] hover:text-white"
                        >
                          {t.confirm}
                        </button>
                        <button
                          type="button"
                          onClick={() => onUpdateReservationStatus(res.id, 'Cancelled')}
                          className="cursor-pointer rounded-full bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-200"
                        >
                          {t.cancel}
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteReservation(res.id)}
                        aria-label={`Delete reservation for ${res.name}`}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {t.remove}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* TAB 2: MENU MANAGER */}
        {activeTab === 'menu' && (
          <section className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#333333]">
                  {t.menuTitle}
                </h2>
                <p className="mt-1 text-sm text-[#333333]/70">
                  {t.menuSub}
                </p>
              </div>
              <button
                type="button"
                onClick={openAddDish}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#8BC53F] px-5 py-2.5 text-sm font-bold text-white shadow-md hover:bg-[#74ab2c]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                {t.addFood}
              </button>
            </div>

            {showDishForm && (
              <form
                onSubmit={handleSaveDish}
                className="mt-6 rounded-3xl border border-[#8BC53F]/40 bg-white p-6 shadow-md"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-bold text-[#333333]">
                    {editingDishId ? t.editDish : t.addDish}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowDishForm(false)}
                    className="cursor-pointer rounded-full p-2 text-[#333333]/60 hover:bg-[#333333]/5"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#333333]/75">
                      Food Name (English) *
                    </label>
                    <input
                      type="text"
                      required
                      value={dishForm.nameEn}
                      onChange={(e) => setDishForm((p) => ({ ...p, nameEn: e.target.value }))}
                      placeholder="Aroma Special Tibs"
                      className="mt-1 w-full rounded-xl border border-[#333333]/15 bg-[#FAFAFA] px-3.5 py-2 text-sm focus:border-[#8BC53F] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#333333]/75">
                      Food Name (Amharic)
                    </label>
                    <input
                      type="text"
                      value={dishForm.nameAm}
                      onChange={(e) => setDishForm((p) => ({ ...p, nameAm: e.target.value }))}
                      placeholder="አሮማ ልዩ ጥብስ"
                      className="mt-1 w-full rounded-xl border border-[#333333]/15 bg-[#FAFAFA] px-3.5 py-2 text-sm focus:border-[#8BC53F] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#333333]/75">
                      Price (ETB) *
                    </label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={dishForm.price}
                      onChange={(e) => setDishForm((p) => ({ ...p, price: e.target.value }))}
                      placeholder="850"
                      className="mt-1 w-full rounded-xl border border-[#333333]/15 bg-[#FAFAFA] px-3.5 py-2 text-sm focus:border-[#8BC53F] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#333333]/75">
                      Category (English)
                    </label>
                    <input
                      type="text"
                      value={dishForm.categoryEn}
                      onChange={(e) => setDishForm((p) => ({ ...p, categoryEn: e.target.value }))}
                      className="mt-1 w-full rounded-xl border border-[#333333]/15 bg-[#FAFAFA] px-3.5 py-2 text-sm focus:border-[#8BC53F] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#333333]/75">
                      Badge (Optional)
                    </label>
                    <input
                      type="text"
                      value={dishForm.badgeEn}
                      onChange={(e) => setDishForm((p) => ({ ...p, badgeEn: e.target.value }))}
                      placeholder="Chef's Special"
                      className="mt-1 w-full rounded-xl border border-[#333333]/15 bg-[#FAFAFA] px-3.5 py-2 text-sm focus:border-[#8BC53F] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2 lg:col-span-3">
                    <label className="block text-xs font-bold uppercase text-[#333333]/75">
                      {t.imageLabel}
                    </label>
                    <div className="mt-1.5 flex flex-wrap items-center gap-4">
                      {dishForm.image ? (
                        <div className="relative">
                          <img
                            src={dishForm.image}
                            alt="Dish preview"
                            className="h-16 w-20 rounded-xl border border-[#333333]/15 object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => setDishForm((p) => ({ ...p, image: '' }))}
                            aria-label={t.removeImage}
                            className="absolute -right-2 -top-2 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-red-600 text-white shadow-md transition-colors hover:bg-red-700"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex h-16 w-28 items-center justify-center rounded-xl border border-dashed border-[#333333]/25 bg-[#FAFAFA] px-2 text-center text-[11px] font-medium text-[#333333]/55">
                          {t.noImage}
                        </div>
                      )}
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#333333] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#8BC53F]">
                        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.uploadBtn}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            handleImageUpload(e);
                            e.target.value = '';
                          }}
                          className="sr-only"
                        />
                      </label>
                      {dishForm.image && (
                        <button
                          type="button"
                          onClick={() => setDishForm((p) => ({ ...p, image: '' }))}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-red-50 px-3.5 py-2 text-xs font-bold text-red-600 transition-colors hover:bg-red-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.removeImage}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#333333]/75">
                      Description (English)
                    </label>
                    <textarea
                      rows="2"
                      value={dishForm.descriptionEn}
                      onChange={(e) =>
                        setDishForm((p) => ({ ...p, descriptionEn: e.target.value }))
                      }
                      className="mt-1 w-full rounded-xl border border-[#333333]/15 bg-[#FAFAFA] px-3.5 py-2 text-sm focus:border-[#8BC53F] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#333333]/75">
                      Description (Amharic)
                    </label>
                    <textarea
                      rows="2"
                      value={dishForm.descriptionAm}
                      onChange={(e) =>
                        setDishForm((p) => ({ ...p, descriptionAm: e.target.value }))
                      }
                      className="mt-1 w-full rounded-xl border border-[#333333]/15 bg-[#FAFAFA] px-3.5 py-2 text-sm focus:border-[#8BC53F] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-5 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowDishForm(false)}
                    className="cursor-pointer rounded-full px-5 py-2 text-sm font-semibold text-[#333333]/75 hover:bg-[#333333]/5"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="cursor-pointer rounded-full bg-[#8BC53F] px-6 py-2 text-sm font-bold text-white hover:bg-[#74ab2c]"
                  >
                    {editingDishId ? 'Save Changes' : 'Add Dish'}
                  </button>
                </div>
              </form>
            )}

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {menuItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-3xl border border-[#333333]/10 bg-white shadow-sm"
                >
                  <img
                    src={item.image}
                    alt={item.en.name}
                    className="h-44 w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#8BC53F]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#5b8722]">
                        {item.en.category}
                      </span>
                      <span className="text-base font-extrabold text-[#333333]">
                        {item.price} {lang === 'am' ? 'ብር' : 'ETB'}
                      </span>
                    </div>
                    <h3 className="mt-2 text-lg font-bold text-[#333333]">
                      {item[lang]?.name || item.en.name}
                    </h3>
                    <p className="mt-1 flex-1 text-xs text-[#333333]/70">
                      {item[lang]?.description || item.en.description}
                    </p>
                    <div className="mt-4 flex justify-end gap-2 border-t border-[#333333]/8 pt-3">
                      <button
                        type="button"
                        onClick={() => openEditDish(item)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#333333]/5 px-3.5 py-1.5 text-xs font-bold text-[#333333] hover:bg-[#8BC53F] hover:text-white"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        {t.edit}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteMenuItem(item.id)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-red-50 px-3.5 py-1.5 text-xs font-bold text-red-600 hover:bg-red-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {t.delete}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 3: REVIEWS MANAGER */}
        {activeTab === 'reviews' && (
          <section className="mt-8">
            <h2 className="font-display text-2xl font-bold text-[#333333]">
              {t.revTitle}
            </h2>
            <p className="mt-1 text-sm text-[#333333]/70">
              {t.revSub}
            </p>

            <div className="mt-6 space-y-4">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-3xl border border-[#333333]/10 bg-white p-6 shadow-sm"
                >
                  {editingReviewId === rev.id ? (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                          type="text"
                          value={reviewDraft.dish}
                          onChange={(e) =>
                            setReviewDraft((p) => ({ ...p, dish: e.target.value }))
                          }
                          className="rounded-xl border border-[#333333]/15 px-3 py-2 text-sm"
                          placeholder="Recommended dish"
                        />
                        <select
                          value={reviewDraft.rating}
                          onChange={(e) =>
                            setReviewDraft((p) => ({ ...p, rating: Number(e.target.value) }))
                          }
                          className="rounded-xl border border-[#333333]/15 px-3 py-2 text-sm"
                        >
                          <option value={5}>5 Stars</option>
                          <option value={4}>4 Stars</option>
                          <option value={3}>3 Stars</option>
                        </select>
                      </div>
                      <textarea
                        rows="2"
                        value={reviewDraft.comment}
                        onChange={(e) =>
                          setReviewDraft((p) => ({ ...p, comment: e.target.value }))
                        }
                        className="w-full rounded-xl border border-[#333333]/15 px-3 py-2 text-sm"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingReviewId(null)}
                          className="cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold text-[#333333]/70 hover:bg-[#333333]/5"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => saveEditReview(rev.id)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#8BC53F] px-4 py-1.5 text-xs font-bold text-white"
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Save
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-[#333333]">{rev.name}</span>
                          <span className="rounded-full bg-[#8BC53F]/15 px-2.5 py-0.5 text-xs font-bold text-[#5b8722]">
                            {rev.dish} • {rev.rating}★
                          </span>
                        </div>
                        <p className="mt-2 text-sm text-[#333333]/80">&ldquo;{rev.comment}&rdquo;</p>
                      </div>
                      <div className="flex shrink-0 gap-2">
                        <button
                          type="button"
                          onClick={() => startEditReview(rev)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#333333]/5 px-3.5 py-1.5 text-xs font-bold text-[#333333] hover:bg-[#8BC53F] hover:text-white"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteReview(rev.id)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-red-50 px-3.5 py-1.5 text-xs font-bold text-red-600 hover:bg-red-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Delete
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 4: SPECIAL DISCOUNT */}
        {activeTab === 'discount' && (
          <section className="mt-8 max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-[#333333]">
              {t.discTitle}
            </h2>
            <p className="mt-1 text-sm text-[#333333]/70">
              {t.discSub}
            </p>

            <form
              onSubmit={handleDiscountSubmit}
              className="mt-6 space-y-5 rounded-3xl border border-[#333333]/10 bg-white p-6 shadow-sm sm:p-8"
            >
              <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-[#333333]/10 bg-[#FAFAFA] p-4">
                <span className="text-sm font-bold text-[#333333]">
                  {t.discToggle}
                </span>
                <input
                  type="checkbox"
                  checked={discountDraft.active}
                  onChange={(e) =>
                    setDiscountDraft((p) => ({ ...p, active: e.target.checked }))
                  }
                  className="h-5 w-5 accent-[#8BC53F]"
                />
              </label>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-[#333333]/75">
                    {t.discPercent}
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="90"
                    value={discountDraft.percent}
                    onChange={(e) =>
                      setDiscountDraft((p) => ({ ...p, percent: e.target.value }))
                    }
                    className="mt-1 w-full rounded-xl border border-[#333333]/15 bg-[#FAFAFA] px-3.5 py-2.5 text-sm focus:border-[#8BC53F] focus:bg-white focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase text-[#333333]/75">
                    {t.discCode}
                  </label>
                  <input
                    type="text"
                    value={discountDraft.code}
                    onChange={(e) =>
                      setDiscountDraft((p) => ({ ...p, code: e.target.value }))
                    }
                    placeholder="AROMA15"
                    className="mt-1 w-full rounded-xl border border-[#333333]/15 bg-[#FAFAFA] px-3.5 py-2.5 text-sm focus:border-[#8BC53F] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-[#333333]/75">
                  {t.discMsg}
                </label>
                <input
                  type="text"
                  required
                  value={discountDraft.title}
                  onChange={(e) =>
                    setDiscountDraft((p) => ({ ...p, title: e.target.value }))
                  }
                  placeholder="Weekend Special on All Burgers & Wood-Fired Pizzas!"
                  className="mt-1 w-full rounded-xl border border-[#333333]/15 bg-[#FAFAFA] px-3.5 py-2.5 text-sm focus:border-[#8BC53F] focus:bg-white focus:outline-none"
                />
              </div>

              {discountSaved && (
                <p className="text-sm font-semibold text-[#5b8722]">
                  {t.discSaved}
                </p>
              )}

              <button
                type="submit"
                className="cursor-pointer rounded-full bg-[#8BC53F] px-7 py-3 text-sm font-bold text-white shadow-md hover:bg-[#74ab2c]"
              >
                {t.discSaveBtn}
              </button>
            </form>
          </section>
        )}
      </main>
    </div>
  );
}
