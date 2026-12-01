export const MENU_ITEMS = [
  {
    id: 'classic-beef-burger',
    price: 850,
    image: '/images/burger.png',
    en: {
      name: 'Classic Beef Burger',
      category: 'Signature Burger',
      description:
        'Flame-seared prime beef patty, aged cheddar, caramelized onions, crisp greens, and house herb sauce on a toasted brioche bun.',
      badge: 'Chef’s Favorite',
    },
    am: {
      name: 'ክላሲክ ቢፍ በርገር',
      category: 'ልዩ በርገር',
      description:
        'በእሳት የተጠበሰ የበሬ ስጋ፣ የበሰለ ቼዳር ቺዝ፣ የተጠበሰ ሽንኩርት፣ ትኩስ ሰላጣ እና የቤታችን ልዩ መረቅ በብሪዮሽ ዳቦ።',
      badge: 'የሼፉ ምርጫ',
    },
  },
  {
    id: 'cheese-pizza',
    price: 750,
    image: '/images/pizza.png',
    en: {
      name: 'Cheese Pizza',
      category: 'Wood-Fired Pizza',
      description:
        'Hand-stretched artisan dough topped with San Marzano tomato sauce, fior di latte mozzarella, aged parmesan, and fresh basil.',
      badge: 'Most Popular',
    },
    am: {
      name: 'ቺዝ ፒዛ',
      category: 'በእንጨት ምድጃ ፒዛ',
      description:
        'በእጅ የተዳመጠ ሊጥ በቲማቲም መረቅ፣ ትኩስ ሞዛሬላ፣ ፓርሜዛን ቺዝ እና ትኩስ ባሲል ቅጠል የተዘጋጀ።',
      badge: 'በጣም ተወዳጅ',
    },
  },
  {
    id: 'crispy-chicken-burger',
    price: 600,
    image: '/images/chicken-burger.png',
    en: {
      name: 'Crispy Chicken Burger',
      category: 'Crispy Poultry',
      description:
        'Buttermilk-brined crispy chicken breast, crunchy lime slaw, dill pickles, and roasted garlic aioli on a warm sesame bun.',
    },
    am: {
      name: 'ክሪስፒ ቺክን በርገር',
      category: 'ጥብስ ዶሮ',
      description:
        'በቅመም የተነከረ ቆርቋሪ የዶሮ ስጋ፣ ትኩስ ሰላጣ እና የተጠበሰ ነጭ ሽንኩርት አዮሊ በሰሊጥ ዳቦ።',
    },
  },
  {
    id: 'french-fries',
    price: 280,
    image: '/images/fries.png',
    en: {
      name: 'French Fries',
      category: 'Crispy Sides',
      description:
        'Double-cooked golden hand-cut potatoes tossed in flaky sea salt, cracked black pepper, and aromatic fresh rosemary.',
    },
    am: {
      name: 'ፍሬንች ፍራይስ',
      category: 'ተጨማሪ ምግብ',
      description:
        'ሁለት ጊዜ የተጠበሱ ወርቃማ ድንች ጥብሶች በባህር ጨው፣ ጥቁር ቁንዶ በርበሬ እና ሮዝሜሪ የተቀመሙ።',
    },
  },
  {
    id: 'grilled-chicken',
    price: 950,
    image: '/images/grilled-chicken.png',
    en: {
      name: 'Grilled Chicken',
      category: 'From the Grill',
      description:
        'Herb-marinated free-range chicken breast grilled over open flame, served with charred seasonal vegetables and zesty lime glaze.',
      badge: 'Healthy Choice',
    },
    am: {
      name: 'ግሪልድ ቺክን',
      category: 'ከምድጃው',
      description:
        'በቅጠላ ቅጠል ተዘጋጅቶ በእሳት የተጠበሰ የዶሮ ስጋ ከተጠበሱ አትክልቶች እና ከሎሚ መረቅ ጋር።',
      badge: 'ጤናማ ምርጫ',
    },
  },
  {
    id: 'fresh-juice',
    price: 220,
    image: '/images/juice.png',
    en: {
      name: 'Fresh Juice',
      category: 'Craft Beverages',
      description:
        'Cold-pressed daily from sun-ripened citrus, garden mint, and crisp lime — refreshing, vibrant, and naturally sweet.',
    },
    am: {
      name: 'ጁስ',
      category: 'መጠጦች',
      description:
        'በየቀኑ ከትኩስ ፍራፍሬዎች፣ ከናና ቅጠል እና ከሎሚ የሚዘጋጅ ቀዝቃዛ እና መንፈስን የሚያድስ መጠጥ።',
    },
  },
];

export const NAV_LINKS = [
  { key: 'home', href: '#home' },
  { key: 'menu', href: '#menu' },
  { key: 'about', href: '#about' },
  { key: 'reviews', href: '#reviews' },
  { key: 'contact', href: '#contact' },
];
