interface KVNamespaceLike {
  get(key: string, type?: 'text' | 'json'): Promise<unknown>;
  put(key: string, value: string): Promise<void>;
}

interface CloudflareEnv {
  banbatt9qr?: KVNamespaceLike;
  KV?: KVNamespaceLike;
  BANBATT_KV?: KVNamespaceLike;
  VITE_FIREBASE_API_KEY?: string;
  FIREBASE_API_KEY?: string;
  ADMIN_EMAIL?: string;
  ADMIN_PASSWORD?: string;
  CLOUDINARY_API_SECRET?: string;
  [key: string]: unknown;
}

interface CloudflarePagesContext {
  request: Request;
  env: CloudflareEnv;
}

interface BanbattStoreData {
  settings: Record<string, unknown>;
  languages: Array<Record<string, unknown>>;
  translations: Array<Record<string, unknown>>;
  photos: Array<Record<string, unknown>>;
  comments: Array<Record<string, unknown>>;
  scans: Array<Record<string, unknown>>;
  updated_at: number;
}

const KV_KEY = 'banbatt_wall_data';

const BAD_WORDS = [
  'fuck',
  'shit',
  'bitch',
  'asshole',
  'bastard',
  'dick',
  'pussy',
  'slut',
  'whore',
  'cunt',
  'nigger',
  'faggot',
  'retard',
  'motherfucker',
  'bullshit',
  'damn',
  'hell',
  'idiot',
  'stupid',
];

function containsBadWord(text: string): boolean {
  const lower = text.toLowerCase();
  return BAD_WORDS.some((w) => new RegExp(`\\b${w}\\b`, 'i').test(lower));
}

function createDefaultData(): BanbattStoreData {
  const now = Date.now();
  return {
    settings: {
      welcome_text: 'WELCOME TO BANBATT',
      logo_url: '/src/assets/images/banbatt_emblem_logo_1797008020404.jpg',
      header_color: '#006A4E',
      header_text_color: '#FFFFFF',
      body_color: '#FFF9F0',
      body_text_color: '#111827',
      button_color: '#F42A41',
      photo_card_color: '#FFFFFF',
      flag_animation: true,
      wall_active: true,
      google_translate_api_key: '',
      default_language: 'en',
      wall_banner_bg: '#005D3F',
      wall_banner_text: '#FFFFFF',
      wall_page_bg: '#EEF1F5',
      wall_left_card_bg: '#FFFFFF',
      wall_left_title_color: '#0C2340',
      wall_activity_bg: '#0C4F37',
      wall_stat_color: '#F4C542',
      wall_panel_bg: '#0C2340',
      wall_comment_card_bg: '#FFFFFF',
      wall_comment_card_text: '#0C2340',
      wall_comment_author_color: '#005D3F',
      wall_footer_bg: '#0C2340',
      wall_footer_text_color: '#FFFFFF',
      wall_banner_padding: 16,
      wall_heading_size: 34,
      wall_subtitle_size: 15,
      wall_scan_title_size: 32,
      wall_qr_size: 240,
      wall_qr_caption_size: 12,
      wall_stat_size: 36,
      wall_comments_title_size: 28,
      wall_comment_text_size: 22,
      wall_comment_padding: 16,
      wall_footer_size: 16,
      wall_left_cols: 5,
      wall_show_flag: true,
      wall_heading_text: 'WELCOME TO BANBATT',
      wall_subtitle_text: 'Explore our gallery • Download photos • Share your experience',
      wall_scan_title: 'SCAN ME',
      wall_qr_caption: 'SCAN THIS QR CODE WITH YOUR MOBILE PHONE',
      wall_activity_title: 'LIVE ACTIVITY',
      wall_visitors_label: 'UNIQUE VISITORS',
      wall_comments_label: 'TOTAL COMMENTS',
      wall_live_comments_title: 'LIVE COMMENTS',
      wall_footer_text: 'BANBATT — SHARING MEMORIES TOGETHER',
      welcome_bg_color: '#006A4E',
      welcome_title_color: '#FFFFFF',
      welcome_subtitle_color: '#D1FAE5',
      flag_bg_color: '#006A4E',
      flag_disc_color: '#F42A41',
      flag_pole_color: '#FBBF24',
      flag_width: 260,
      flag_disc_radius: 60,
      flag_border_radius: 6,
      flag_pole_width: 8,
      welcome_title_size: 38,
      welcome_subtitle_size: 18,
      welcome_duration_ms: 2000,
      visitor_max_width: 1152,
      visitor_header_padding: 12,
      visitor_logo_size: 44,
      visitor_header_title_size: 20,
      visitor_stats_size: 13,
      visitor_lang_btn_size: 14,
      visitor_card_padding: 20,
      visitor_card_radius: 16,
      visitor_comment_heading_size: 20,
      visitor_input_size: 15,
      visitor_btn_size: 15,
      visitor_btn_py: 11,
      visitor_gallery_cols: 'default',
      visitor_gallery_title_size: 24,
      visitor_photo_title_size: 16,
      visitor_photo_desc_size: 14,
      visitor_footer_size: 14,
      visitor_comment_card_bg: '#FFFFFF',
      visitor_input_bg: '#FFFFFF',
      visitor_input_text: '#111827',
      visitor_footer_bg: '#FFF9F0',
      visitor_footer_text_color: '#374151',
    },
    languages: [
      {id: 'en', code: 'en', name: 'English', native_name: 'English', active: true, order: 1},
      {id: 'bn', code: 'bn', name: 'Bangla', native_name: 'বাংলা', active: true, order: 2},
      {id: 'ar', code: 'ar', name: 'Arabic', native_name: 'العربية', active: true, order: 3},
      {id: 'zh', code: 'zh', name: 'Chinese', native_name: '中文', active: true, order: 4},
    ],
    translations: [
      {id: 'welcome_text', key: 'welcome_text', en: 'WELCOME TO BANBATT', bn: 'ব্যানব্যাটে স্বাগতম', ar: 'مرحباً بكم في بانبات', zh: '欢迎来到 BANBATT'},
      {id: 'welcome_subtitle', key: 'welcome_subtitle', en: 'WELCOME TO BANGLADESH', bn: 'বাংলাদেশে স্বাগতম', ar: 'مرحباً بكم في بنغلاديش', zh: '欢迎来到孟加拉国'},
      {id: 'people_joined', key: 'people_joined', en: 'People Joined', bn: 'জন যুক্ত হয়েছেন', ar: 'شخص انضم', zh: '人已加入'},
      {id: 'comments_label', key: 'comments_label', en: 'Comments', bn: 'টি মন্তব্য', ar: 'تعليقات', zh: '条评论'},
      {id: 'leave_comment', key: 'leave_comment', en: 'Leave a Live Comment', bn: 'লাইভ মন্তব্য লিখুন', ar: 'اترك تعليقاً مباشراً', zh: '发表实时评论'},
      {id: 'your_name', key: 'your_name', en: 'Your Name (Optional)', bn: 'আপনার নাম (ঐচ্ছিক)', ar: 'اسمك (اختياري)', zh: '您的姓名（选填）'},
      {id: 'write_comment', key: 'write_comment', en: 'Write your comment for the live screen...', bn: 'লাইভ স্ক্রিনের জন্য আপনার মন্তব্য লিখুন...', ar: 'اكتب تعليقك للشاشة المباشرة...', zh: '写下您想在大屏幕上展示的评论...'},
      {id: 'send_comment', key: 'send_comment', en: 'Send Comment', bn: 'মন্তব্য পাঠান', ar: 'إرسال التعليق', zh: '发送评论'},
      {id: 'sent_pending', key: 'sent_pending', en: 'Sent! Live on screen now', bn: 'পাঠানো হয়েছে! এখনই লাইভ স্ক্রিনে দেখা যাচ্ছে', ar: 'تم الإرسال! يظهر الآن على الشاشة', zh: '已发送！已实时显示在大屏幕上'},
      {id: 'empty_comment_error', key: 'empty_comment_error', en: 'Please write a comment before sending.', bn: 'পাঠানোর আগে অনুগ্রহ করে একটি মন্তব্য লিখুন।', ar: 'يرجى كتابة تعليق قبل الإرسال.', zh: '发送前请先输入评论内容。'},
      {id: 'blocked_word_error', key: 'blocked_word_error', en: 'Please keep comments respectful and appropriate.', bn: 'অনুগ্রহ করে শালীন ও উপযুক্ত মন্তব্য লিখুন।', ar: 'يرجى الحفاظ على احترام وملاءمة التعليقات.', zh: '请保持评论文明礼貌。'},
      {id: 'gallery_title', key: 'gallery_title', en: 'Event Photo Gallery', bn: 'অনুষ্ঠানের ছবির গ্যালারি', ar: 'معرض صور الفعالية', zh: '活动照片画廊'},
      {id: 'download_btn', key: 'download_btn', en: 'Download', bn: 'ডাউনলোড', ar: 'تحميل', zh: '下载'},
      {id: 'modal_download_btn', key: 'modal_download_btn', en: 'Download Original', bn: 'মূল ছবি ডাউনলোড করুন', ar: 'تحميل الصورة الأصلية', zh: '下载原图'},
      {id: 'no_photos', key: 'no_photos', en: 'Photos will appear here shortly.', bn: 'শীঘ্রই এখানে ছবি যুক্ত হবে।', ar: 'ستظهر الصور هنا قريباً.', zh: '照片即将展示。'},
      {id: 'powered_by', key: 'powered_by', en: 'Powered by BANBATT', bn: 'সৌজন্যে: BANBATT', ar: 'بدعم من BANBATT', zh: '由 BANBATT 提供支持'},
      {id: 'footer_wall_link', key: 'footer_wall_link', en: 'Live Wall', bn: 'লাইভ ওয়াল', ar: 'الشاشة المباشرة', zh: '实时大屏'},
      {id: 'footer_admin_link', key: 'footer_admin_link', en: 'Admin Panel', bn: 'অ্যাডমিন প্যানেল', ar: 'لوحة الإدارة', zh: '管理后台'},
      {id: 'change_language', key: 'change_language', en: 'Language', bn: 'ভাষা', ar: 'اللغة', zh: '语言'},
      {id: 'select_language_title', key: 'select_language_title', en: 'Select Your Language', bn: 'আপনার ভাষা নির্বাচন করুন', ar: 'اختر لغتك', zh: '选择您的语言'},
    ],
    photos: [
      {
        id: 'photo_1',
        title_en: 'Grand Opening Ceremony',
        title_bn: 'উদ্বোধনী অনুষ্ঠান',
        title_ar: 'حفل الافتتاح الكبير',
        title_zh: '盛大开幕式',
        description_en: 'Distinguished guests and delegations gathered for the opening address.',
        description_bn: 'উদ্বোধনী বক্তব্যের জন্য সম্মানিত অতিথি ও প্রতিনিধিরা সমবেত হয়েছেন।',
        description_ar: 'تجمع الضيوف الكرام والوفود لحضور الكلمة الافتتاحية.',
        description_zh: '尊敬的嘉宾和代表团齐聚一堂，参加开幕致辞仪式。',
        cloudinary_url: '/src/assets/images/event_opening_ceremony_1797008021449.jpg',
        cloudinary_id: 'event_opening_ceremony',
        sort_order: 1,
        created_at: now - 400000,
      },
      {
        id: 'photo_2',
        title_en: 'Traditional Cultural Performance',
        title_bn: 'ঐতিহ্যবাহী সাংস্কৃতিক পরিবেশনা',
        title_ar: 'عرض ثقافي تقليدي',
        title_zh: '传统文艺演出',
        description_en: 'Artists presenting classical folk dance in vibrant red and emerald attire.',
        description_bn: 'লাল ও সবুজ ঐতিহ্যবাহী পোশাকে শিল্পীদের মনোমুগ্ধকর লোকনৃত্য পরিবেশনা।',
        description_ar: 'فنانون يقدمون رقصات شعبية تقليدية بأزياء حمراء وخضراء زاهية.',
        description_zh: '演员们身着红绿传统服饰献上精彩的民族舞蹈表演。',
        cloudinary_url: '/src/assets/images/cultural_stage_performance_1797008023312.jpg',
        cloudinary_id: 'cultural_stage_performance',
        sort_order: 2,
        created_at: now - 300000,
      },
      {
        id: 'photo_3',
        title_en: 'International Fellowship Reception',
        title_bn: 'আন্তর্জাতিক অতিথি সংবর্ধনা',
        title_ar: 'استقبال الصداقة الدولي',
        title_zh: '国际交流招待会',
        description_en: 'Delegates and visitors sharing warm conversations in the main hall.',
        description_bn: 'প্রধান হলে অতিথি ও দর্শনার্থীদের সৌহার্দ্যপূর্ণ মতবিনিময়।',
        description_ar: 'المندوبون والزوار يتبادلون الأحاديث الودية في القاعة الرئيسية.',
        description_zh: '来自各地的代表和来宾在主厅亲切交流。',
        cloudinary_url: '/src/assets/images/guests_reception_hall_1797008022877.jpg',
        cloudinary_id: 'guests_reception_hall',
        sort_order: 3,
        created_at: now - 200000,
      },
      {
        id: 'photo_4',
        title_en: 'Heritage & Craft Showcase',
        title_bn: 'ঐতিহ্য ও কারুশিল্প প্রদর্শনী',
        title_ar: 'معرض التراث والحرف اليدوية',
        title_zh: '传统文化与手工艺展',
        description_en: 'Handwoven Jamdani textiles, brass artistry, and archival photographs.',
        description_bn: 'হাতে বোনা জামদানি বস্ত্র, পিতলের শিল্পকর্ম এবং ঐতিহাসিক আলোকচিত্র।',
        description_ar: 'منسوجات جامداني اليدوية والتحف النحاسية والصور الأرشيفية.',
        description_zh: '手工编织的詹达尼织物、黄铜工艺品和历史档案照片展。',
        cloudinary_url: '/src/assets/images/heritage_craft_showcase_1797008023430.jpg',
        cloudinary_id: 'heritage_craft_showcase',
        sort_order: 4,
        created_at: now - 100000,
      },
    ],
    comments: [
      {
        id: 'comment_1',
        name: 'Maj. Tariq Rahman',
        message: 'Warmest greetings to everyone attending the BANBATT Live Exhibition today!',
        language: 'en',
        status: 'approved',
        created_at: now - 180000,
      },
      {
        id: 'comment_2',
        name: 'Nadia Chowdhury',
        message: 'The cultural performance and heritage showcase look extraordinary.',
        language: 'en',
        status: 'approved',
        created_at: now - 120000,
      },
      {
        id: 'comment_3',
        name: 'Guest',
        message: 'Proud to celebrate Bangladesh hospitality and unity together.',
        language: 'en',
        status: 'approved',
        created_at: now - 60000,
      },
    ],
    scans: [
      {id: 'scan_1', language_selected: 'en', created_at: now - 300000},
      {id: 'scan_2', language_selected: 'bn', created_at: now - 240000},
      {id: 'scan_3', language_selected: 'ar', created_at: now - 180000},
    ],
    updated_at: now,
  };
}

function getKv(env: CloudflareEnv): KVNamespaceLike | undefined {
  return env.banbatt9qr || env.KV || env.BANBATT_KV;
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });
}

async function readStore(kv: KVNamespaceLike): Promise<BanbattStoreData> {
  const existing = (await kv.get(KV_KEY, 'json')) as Partial<BanbattStoreData> | null;
  if (existing && typeof existing === 'object' && existing.settings) {
    const defaults = createDefaultData();
    const existingTranslations = Array.isArray(existing.translations)
      ? existing.translations
      : defaults.translations;
    const existingKeys = new Set(existingTranslations.map((t) => String(t.key || t.id || '')));
    const mergedTranslations = [
      ...existingTranslations,
      ...defaults.translations.filter((d) => !existingKeys.has(String(d.key))),
    ];
    return {
      settings: {...defaults.settings, ...existing.settings},
      languages: Array.isArray(existing.languages) ? existing.languages : defaults.languages,
      translations: mergedTranslations,
      photos: Array.isArray(existing.photos) ? existing.photos : defaults.photos,
      comments: Array.isArray(existing.comments) ? existing.comments : defaults.comments,
      scans: Array.isArray(existing.scans) ? existing.scans : defaults.scans,
      updated_at: Number(existing.updated_at) || Date.now(),
    };
  }
  const initial = createDefaultData();
  await kv.put(KV_KEY, JSON.stringify(initial));
  return initial;
}

async function verifyAdminRequest(request: Request, env: CloudflareEnv): Promise<boolean> {
  const authHeader = request.headers.get('Authorization') || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) return false;

  // 1. Verify Firebase ID Token via Identity Toolkit lookup
  const fbKey = (env.VITE_FIREBASE_API_KEY || env.FIREBASE_API_KEY || '').trim();
  if (fbKey && fbKey !== 'PASTE_HERE') {
    try {
      const res = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(fbKey)}`,
        {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({idToken: token}),
        },
      );
      if (res.ok) {
        const data = (await res.json()) as {users?: Array<{localId?: string}>};
        if (Array.isArray(data.users) && data.users.length > 0) {
          return true;
        }
      }
    } catch {
      // Fall through to local token verification
    }
  }

  // 2. Fallback: verify local admin secret token if Firebase Auth is not configured
  const fallbackSecret = (env.ADMIN_PASSWORD || env.CLOUDINARY_API_SECRET || 'banbatt2026').trim();
  if (token === fallbackSecret) {
    return true;
  }

  return false;
}

export async function onRequestGet(context: CloudflarePagesContext): Promise<Response> {
  const kv = getKv(context.env);
  if (!kv) {
    return jsonResponse({kvAvailable: false});
  }
  try {
    const data = await readStore(kv);
    return jsonResponse({kvAvailable: true, data});
  } catch (err) {
    return jsonResponse(
      {kvAvailable: false, error: err instanceof Error ? err.message : 'KV read failed'},
      500,
    );
  }
}

export async function onRequestPost(context: CloudflarePagesContext): Promise<Response> {
  const kv = getKv(context.env);
  if (!kv) {
    return jsonResponse({kvAvailable: false, error: 'KV binding not found'}, 200);
  }

  let body: {action?: string; payload?: Record<string, unknown>} = {};
  try {
    body = (await context.request.json()) as {action?: string; payload?: Record<string, unknown>};
  } catch {
    return jsonResponse({error: 'Invalid JSON request body'}, 400);
  }

  const action = String(body.action || '');
  const payload = (body.payload && typeof body.payload === 'object' ? body.payload : {}) as Record<
    string,
    unknown
  >;

  const data = await readStore(kv);
  const now = Date.now();

  // Public visitor actions
  if (action === 'record_scan') {
    const lang = String(payload.language_selected || 'en').slice(0, 16);
    data.scans.push({
      id: `scan_${now}_${Math.random().toString(36).slice(2, 6)}`,
      language_selected: lang,
      created_at: now,
    });
    data.updated_at = now;
    await kv.put(KV_KEY, JSON.stringify(data));
    return jsonResponse({ok: true, kvAvailable: true, data});
  }

  if (action === 'add_comment') {
    const rawName = String(payload.name || '').trim();
    const rawMsg = String(payload.message || '').trim();
    const lang = String(payload.language || 'en').slice(0, 16);

    if (!rawMsg) {
      return jsonResponse({error: 'Comment message is required.'}, 400);
    }
    if (containsBadWord(rawMsg) || containsBadWord(rawName)) {
      return jsonResponse({error: 'Inappropriate language is not allowed.'}, 400);
    }

    const comment = {
      id: `comment_${now}_${Math.random().toString(36).slice(2, 6)}`,
      name: (rawName || 'Guest').slice(0, 60),
      message: rawMsg.slice(0, 400),
      language: lang,
      status: 'approved',
      created_at: now,
    };
    data.comments.unshift(comment);
    data.updated_at = now;
    await kv.put(KV_KEY, JSON.stringify(data));
    return jsonResponse({ok: true, kvAvailable: true, comment, data});
  }

  // Admin-only actions
  const isAdmin = await verifyAdminRequest(context.request, context.env);
  if (!isAdmin) {
    return jsonResponse({error: 'Unauthorized admin action. Please sign in again.'}, 401);
  }

  switch (action) {
    case 'save_settings': {
      data.settings = {...data.settings, ...payload};
      break;
    }
    case 'update_comment': {
      const cid = String(payload.id || '');
      const status = payload.status === 'rejected' ? 'rejected' : 'approved';
      data.comments = data.comments.map((c) => (c.id === cid ? {...c, status} : c));
      break;
    }
    case 'delete_comment': {
      const cid = String(payload.id || '');
      data.comments = data.comments.filter((c) => c.id !== cid);
      break;
    }
    case 'add_photo': {
      const id = String(payload.id || `photo_${now}_${Math.random().toString(36).slice(2, 6)}`);
      data.photos.push({...payload, id, created_at: Number(payload.created_at) || now});
      break;
    }
    case 'update_photo': {
      const pid = String(payload.id || '');
      data.photos = data.photos.map((p) => (p.id === pid ? {...p, ...payload} : p));
      break;
    }
    case 'delete_photo': {
      const pid = String(payload.id || '');
      data.photos = data.photos.filter((p) => p.id !== pid);
      break;
    }
    case 'reorder_photos': {
      const updates = Array.isArray(payload.updates)
        ? (payload.updates as Array<{id: string; sort_order: number}>)
        : [];
      const orderMap = new Map(updates.map((u) => [u.id, Number(u.sort_order)]));
      data.photos = data.photos.map((p) =>
        orderMap.has(String(p.id)) ? {...p, sort_order: orderMap.get(String(p.id))} : p,
      );
      break;
    }
    case 'add_language': {
      const newLang = payload.language as Record<string, unknown> | undefined;
      if (newLang && newLang.code) {
        const code = String(newLang.code);
        if (!data.languages.some((l) => l.code === code)) {
          data.languages.push(newLang);
        }
      }
      if (Array.isArray(payload.translations)) {
        data.translations = payload.translations as Array<Record<string, unknown>>;
      }
      if (Array.isArray(payload.photos)) {
        data.photos = payload.photos as Array<Record<string, unknown>>;
      }
      break;
    }
    case 'toggle_language': {
      const lid = String(payload.id || '');
      const active = Boolean(payload.active);
      data.languages = data.languages.map((l) =>
        l.id === lid || l.code === lid ? {...l, active} : l,
      );
      break;
    }
    case 'delete_language': {
      const lid = String(payload.id || '');
      data.languages = data.languages.filter(
        (l) => !((l.id === lid || l.code === lid) && l.code !== 'en'),
      );
      break;
    }
    case 'save_translations': {
      const langCode = String(payload.langCode || 'en');
      const map = (payload.map && typeof payload.map === 'object' ? payload.map : {}) as Record<
        string,
        string
      >;
      data.translations = data.translations.map((row) => ({
        ...row,
        [langCode]: map[String(row.key)] ?? row[langCode],
      }));
      break;
    }
    case 'save_translation_row': {
      const row = payload.row as Record<string, unknown> | undefined;
      if (row && row.key) {
        const exists = data.translations.some((t) => t.key === row.key);
        data.translations = exists
          ? data.translations.map((t) => (t.key === row.key ? {...t, ...row} : t))
          : [...data.translations, row];
      }
      break;
    }
    case 'init_defaults': {
      const defaults = createDefaultData();
      data.settings = defaults.settings;
      data.languages = defaults.languages;
      data.translations = defaults.translations;
      if (data.photos.length === 0) {
        data.photos = defaults.photos;
      }
      break;
    }
    default:
      return jsonResponse({error: `Unknown action: ${action}`}, 400);
  }

  data.updated_at = now;
  await kv.put(KV_KEY, JSON.stringify(data));
  return jsonResponse({ok: true, kvAvailable: true, data});
}
