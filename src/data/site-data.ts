export type LocaleCode = 'en' | 'ml' | 'hi';

export interface LocalizedText {
  en: string;
  ml: string;
  hi: string;
}

export interface CivicConcept {
  slug: string;
  gameSystem: string;
  constitutionalAnchor: string;
  titles: LocalizedText;
  summary: LocalizedText;
  primarySourceUrls: string[];
}

export interface VerifiedScreenshot {
  id: string;
  file: string;
  screenCode: string;
  title: string;
  localeBadge: string;
  themeBadge: string;
  caption: string;
}

export interface StorefrontChannel {
  id: string;
  name: string;
  targets: string;
  badge: string;
  summary: string;
}

export interface ReleaseArtifact {
  id: string;
  platform: string;
  architecture: string;
  status: 'verified' | 'staged';
  filename: string;
  sizeLabel: string;
  sha256: string;
  notes: string;
}

export const STOREFRONT_CHANNELS: StorefrontChannel[] = [
  {
    id: 'steam',
    name: 'Steam',
    targets: 'macOS · Windows · Linux / SteamOS',
    badge: 'COMING SOON',
    summary:
      'Native pure-Rust Bevy 0.20.1 desktop release with full Keyboard + Gamepad support, Steam Deck-ready UI, and local Ava Core / MemKernel.',
  },
  {
    id: 'apple-app-store',
    name: 'Apple App Store',
    targets: 'macOS Apple Silicon · iOS · iPadOS',
    badge: 'COMING SOON',
    summary:
      'Apple Silicon Metal native release (109.55 FPS verified on M2 Pro) with offline-first Data Not Collected privacy posture and trilingual EN/ML/HI shaping.',
  },
  {
    id: 'google-play',
    name: 'Google Play Store',
    targets: 'Android Phones · Tablets · Foldables',
    badge: 'COMING SOON',
    summary:
      'Offline-first mobile and tablet edition designed around the same deterministic mos-sim core, touch-friendly Gazette Desk, and local civic codex.',
  },
  {
    id: 'standalone',
    name: 'Standalone Offline',
    targets: 'macOS · Linux / Omega OS · Windows',
    badge: 'DEV PREVIEW',
    summary:
      'Direct DRM-free offline packages verified with SHA-256 & NSA CNSA 2.0 release manifests, zero launcher lock-in, and full ScenarioModV1 support.',
  },
];

export const SITE_VERSION = '0.2.0';
export const CIVIC_SCHEMA_V1 = 'Innvt.CivicConcepts.v1';

export function buildRashtreeyaUri(slug: string, locale: LocaleCode): string {
  return `rashtreeya://concept/${slug}?lang=${locale}&ref=ministersofstate&schema=${CIVIC_SCHEMA_V1}`;
}

export const VERIFIED_SCREENSHOTS: VerifiedScreenshot[] = [
  {
    id: 'gazette-en',
    file: '/screenshots/01-gazette-dark-en.png',
    screenCode: 'G02',
    title: 'Constitutional Gazette Desk (English)',
    localeBadge: 'EN',
    themeBadge: 'Cabinet Obsidian',
    caption: 'Quarterly dossier decision desk balancing Sreyas stewardship against short-term Preyas expediency.',
  },
  {
    id: 'gazette-ml',
    file: '/screenshots/02-gazette-dark-ml.png',
    screenCode: 'G02 · ML',
    title: 'Malayalam Complex-Script Shaping (mlm2)',
    localeBadge: 'മലയാളം',
    themeBadge: 'Cabinet Obsidian',
    caption: 'Authentic Linebender parley + harfrust + swash Malayalam conjuncts, chillu letters, and rupee telemetry.',
  },
  {
    id: 'gazette-hi',
    file: '/screenshots/03-gazette-light-hi.png',
    screenCode: 'G03 · HI',
    title: 'Devanagari Hindi on Gazette Parchment (dev2)',
    localeBadge: 'हिन्दी',
    themeBadge: 'Gazette Parchment',
    caption: 'Warm archival light mode (15.56:1 WCAG AAA ink contrast) with crisp Devanagari shirorekha shaping.',
  },
  {
    id: 'federal-map',
    file: '/screenshots/04-federal-map-fc.png',
    screenCode: 'G04',
    title: 'Republic of Samyukta & 16th FC Sliders',
    localeBadge: 'EN',
    themeBadge: 'Cabinet Obsidian',
    caption: 'Live 6-factor Finance Commission horizontal devolution controls across 8 archetype States + Indraprastha NCT.',
  },
  {
    id: 'parliament',
    file: '/screenshots/05-parliament-hemicycle.png',
    screenCode: 'G05',
    title: '540-Seat Jan Sabha & 240-Seat Rajya Parishad',
    localeBadge: 'EN',
    themeBadge: 'Cabinet Obsidian',
    caption: 'Proportional bicameral hemicycle, Ordinary vs. Article 110 Money Bill route toggle, and live whip projections.',
  },
  {
    id: 'ai-hearing',
    file: '/screenshots/06-ai-hearing-memkernel.png',
    screenCode: 'G06',
    title: 'AI Cabinet Hearing & MemKernel Inspector',
    localeBadge: 'EN',
    themeBadge: 'Cabinet Obsidian',
    caption: 'In-process Ava Core + MemKernel U > T > A trust-ring isolation (64 KiB cap/persona, native AMK1 snapshots).',
  },
  {
    id: 'civic-codex-ml',
    file: '/screenshots/07-civic-codex-ml.png',
    screenCode: 'G07 · ML',
    title: 'Rashtreeya One-Way Civic Codex Drawer',
    localeBadge: 'മലയാളം',
    themeBadge: 'Cabinet Obsidian',
    caption: 'Strictly read-only Innvt.CivicConcepts.v1 knowledge bridge with zero write-back or partisan payload.',
  },
];

export const RELEASE_ARTIFACTS: ReleaseArtifact[] = [
  {
    id: 'macos-arm64',
    platform: 'macOS Apple Silicon (Standalone)',
    architecture: 'aarch64-apple-darwin',
    status: 'verified',
    filename: 'MinisterOfState-0.2.0-osx-arm64.app.zip',
    sizeLabel: '29 MB',
    sha256: '854642383835df74b8c092c749ad22cca1dd3813e1498dd7299b01307e76dbf0',
    notes: 'Signed Release .app bundle (codesign --deep --strict valid), 109.55 FPS Metal GPU verified, 4/4 Indic font layers, --headless-smoke & 250-cycle soak PASS (19.88 MiB peak RSS).',
  },
  {
    id: 'linux-omega-arm64',
    platform: 'Linux & Omega OS arm64 (Standalone)',
    architecture: 'aarch64-unknown-linux-gnu',
    status: 'verified',
    filename: 'MinisterOfState-0.2.0-linux-arm64-omega.tar.gz',
    sizeLabel: '33 MB',
    sha256: 'cb6b665c8936939308b2d36048b5c662949dbadaeb3b9e56d74f473c837bbcb9',
    notes: 'Built on Debian 13 Trixie / Rust 1.100.0; includes FreeDesktop .desktop, AppStream metainfo, Innvt.OmegaAppPackage.v1 manifest (0 omega-sysd deps); live Linux arm64 --headless-smoke & 200-cycle soak PASS.',
  },
  {
    id: 'windows-x64',
    platform: 'Windows 10 / 11 Desktop (Standalone)',
    architecture: 'x86_64-pc-windows-msvc / gnu',
    status: 'staged',
    filename: 'MinisterOfState-0.2.0-win-x64.zip',
    sizeLabel: 'Build on Windows Host',
    sha256: 'Staged via packaging/windows/package-windows.ps1',
    notes: 'PerMonitorV2 DPI + UTF-8 manifest and PowerShell 7+ / MinGW cross-build scripts staged; pending native Windows host compilation.',
  },
];

export const CIVIC_CONCEPTS: CivicConcept[] = [
  {
    slug: 'minister-of-state-independent-vs-attached',
    gameSystem: 'mos_sim::parliament::dual_key_mos',
    constitutionalAnchor: 'Constitution of India, Articles 74–75 & Transaction of Business Rules',
    titles: {
      en: 'Minister of State: Attached vs. Independent Charge',
      ml: 'സഹമന്ത്രി: അറ്റാച്ച്ഡ് vs സ്വതന്ത്ര ചുമതല',
      hi: 'राज्य मंत्री: संबद्ध बनाम स्वतंत्र प्रभार',
    },
    summary: {
      en: 'A Minister of State (Independent Charge) heads a ministry directly without reporting to a Cabinet Minister, whereas an attached MoS assists a Cabinet Minister with delegated portfolios.',
      ml: 'സ്വതന്ത്ര ചുമതലയുള്ള സഹമന്ത്രി കാബിനറ്റ് മന്ത്രിക്ക് കീഴിലല്ലാതെ മന്ത്രാലയം നയിക്കുന്നു; അറ്റാച്ച്ഡ് സഹമന്ത്രി കാബിനറ്റ് മന്ത്രിയെ സഹായിക്കുന്നു.',
      hi: 'स्वतंत्र प्रभार वाले राज्य मंत्री सीधे मंत्रालय का नेतृत्व करते हैं, जबकि संबद्ध राज्य मंत्री कैबिनेट मंत्री के साथ दायित्व निभाते हैं।',
    },
    primarySourceUrls: ['https://indiacode.nic.in/', 'https://cabsec.gov.in/'],
  },
  {
    slug: 'finance-commission-horizontal-devolution',
    gameSystem: 'mos_sim::fiscal::horizontal_devolution',
    constitutionalAnchor: 'Constitution of India, Articles 270 & 280',
    titles: {
      en: 'Finance Commission & Horizontal Tax Devolution',
      ml: 'ധനകാര്യ കമ്മീഷനും നികുതി വിഭജനവും',
      hi: 'वित्त आयोग और क्षैतिज कर हस्तांतरण',
    },
    summary: {
      en: 'Constituted every five years under Article 280 to recommend how net Union tax proceeds are shared vertically between Union and States and horizontally among States.',
      ml: 'കേന്ദ്ര നികുതി വരുമാനം കേന്ദ്രവും സംസ്ഥാനങ്ങളും തമ്മിലും സംസ്ഥാനങ്ങൾക്കിടയിലും പങ്കിടാൻ ഓരോ 5 വർഷത്തിലും ആർട്ടിക്കിൾ 280 പ്രകാരം രൂപീകരിക്കുന്ന ഭരണഘടനാ സമിതി.',
      hi: 'अनुच्छेद 280 के तहत प्रत्येक 5 वर्ष में गठित संवैधानिक वित्त आयोग संघ और राज्यों के बीच शुद्ध कर राजस्व के बंटवारे की सिफारिश करता है।',
    },
    primarySourceUrls: ['https://fincomindia.nic.in/', 'https://indiacode.nic.in/'],
  },
  {
    slug: 'cesses-surcharges-vs-divisible-pool',
    gameSystem: 'mos_sim::fiscal::divisible_pool',
    constitutionalAnchor: 'Constitution of India, Article 271',
    titles: {
      en: 'Cesses & Surcharges vs. Divisible Tax Pool',
      ml: 'സെസ്സുകളും സർചാർജുകളും vs വിഭജന നികുതി ശേഖരം',
      hi: 'उपकर और अधिभार बनाम विभाज्य कर पूल',
    },
    summary: {
      en: 'Under Article 271, Parliament may levy cesses and surcharges for specific Union purposes; unlike regular Union taxes, these proceeds are excluded from the divisible pool shared with States.',
      ml: 'ആർട്ടിക്കിൾ 271 പ്രകാരം പാർലമെന്റിന് ചുമത്തുന്ന സെസ്സുകളും സർചാർജുകളും സംസ്ഥാനങ്ങളുമായി പങ്കിടുന്ന വിഭജന നികുതി ശേഖരത്തിൽ ഉൾപ്പെടുന്നില്ല.',
      hi: 'अनुच्छेद 271 के अंतर्गत संसद द्वारा लगाए गए उपकर और अधिभार राज्यों के साथ साझा किए जाने वाले विभाज्य कर पूल से बाहर रहते हैं।',
    },
    primarySourceUrls: ['https://indiacode.nic.in/', 'https://cag.gov.in/'],
  },
  {
    slug: 'seventh-schedule-union-state-concurrent-lists',
    gameSystem: 'mos_sim::parliament::jurisdiction',
    constitutionalAnchor: 'Constitution of India, Article 246 & Seventh Schedule',
    titles: {
      en: 'Seventh Schedule: Union, State & Concurrent Lists',
      ml: 'ഏഴാം പട്ടിക: യൂണിയൻ, സംസ്ഥാന, കൺകറന്റ് ലിസ്റ്റുകൾ',
      hi: 'सातवीं अनुसूची: संघ, राज्य और समवर्ती सूचियाँ',
    },
    summary: {
      en: 'Divides legislative jurisdiction between Parliament (Union List), State Legislatures (State List), and shared domains (Concurrent List where Union law prevails on conflict).',
      ml: 'പാർലമെന്റിനും സംസ്ഥാന നിയമസഭകൾക്കും ഇടയിലുള്ള നിയമനിർമ്മാണ അധികാരങ്ങൾ യൂണിയൻ, സംസ്ഥാന, കൺകറന്റ് ലിസ്റ്റുകളായി വിഭജിക്കുന്നു.',
      hi: 'संसद (संघ सूची), राज्य विधानमंडलों (राज्य सूची) और साझा विषयों (समवर्ती सूची) के बीच विधायी अधिकारों का विभाजन करती है।',
    },
    primarySourceUrls: ['https://indiacode.nic.in/', 'https://prsindia.org/'],
  },
  {
    slug: 'money-bill-vs-ordinary-bill',
    gameSystem: 'mos_sim::parliament::bill_route',
    constitutionalAnchor: 'Constitution of India, Articles 109 & 110',
    titles: {
      en: 'Money Bill vs. Ordinary Bill',
      ml: 'മണി ബിൽ vs സാധാരണ ബിൽ',
      hi: 'धन विधेयक बनाम साधारण विधेयक',
    },
    summary: {
      en: 'An Ordinary Bill requires passage in both Houses; a Money Bill certified under Article 110 can only originate in the Lower House and the Upper House cannot reject or amend it beyond 14 days.',
      ml: 'സാധാരണ ബിൽ ഇരുസഭകളും പാസാക്കണം; ആർട്ടിക്കിൾ 110 പ്രകാരമുള്ള മണി ബിൽ ലോക്‌സഭയിൽ മാത്രം അവതരിപ്പിക്കുകയും രാജ്യസഭയ്ക്ക് 14 ദിവസത്തിനപ്പുറം തടയാനാകാതെ വരികയും ചെയ്യുന്നു.',
      hi: 'साधारण विधेयक दोनों सदनों से पारित होना आवश्यक है; अनुच्छेद 110 के तहत प्रमाणित धन विधेयक पर राज्य सभा केवल 14 दिन तक सिफारिश कर सकती है।',
    },
    primarySourceUrls: ['https://sansad.in/', 'https://prsindia.org/'],
  },
  {
    slug: 'anti-defection-tenth-schedule',
    gameSystem: 'mos_sim::parliament::whip_and_defection',
    constitutionalAnchor: 'Constitution of India, Tenth Schedule (52nd & 91st Amendments)',
    titles: {
      en: 'Anti-Defection Law (Tenth Schedule)',
      ml: 'കൂറുമാറ്റ നിരോധന നിയമം (പത്താം പട്ടിക)',
      hi: 'दल-बदल विरोधी कानून (दसवीं अनुसूची)',
    },
    summary: {
      en: 'Disqualifies legislators who voluntarily give up party membership or vote contrary to the party whip, with merger exceptions requiring at least two-thirds of legislative party members.',
      ml: 'പാർട്ടി വിപ്പ് ലംഘിച്ച് വോട്ട് ചെയ്യുന്നതോ അംഗത്വം ഉപേക്ഷിക്കുന്നതോ ആയ അംഗങ്ങളെ അയോഗ്യരാക്കുന്നു; മൂന്നിൽ രണ്ട് അംഗങ്ങളുടെ ലയനത്തിന് മാത്രം ഇളവുണ്ട്.',
      hi: 'पार्टी व्हिप के विरुद्ध मतदान करने या सदस्यता छोड़ने पर अयोग्यता का प्रावधान है; विलय के लिए कम से कम दो-तिहाई सदस्यों की सहमति आवश्यक है।',
    },
    primarySourceUrls: ['https://indiacode.nic.in/', 'https://prsindia.org/'],
  },
  {
    slug: 'no-confidence-motion-floor-test',
    gameSystem: 'mos_sim::parliament::floor_test',
    constitutionalAnchor: 'Constitution of India, Article 75(3)',
    titles: {
      en: 'No-Confidence Motion & Parliamentary Floor Test',
      ml: 'അവിശ്വാസ പ്രമേയവും സഭാ ഭൂരിപക്ഷ പരിശോധനയും',
      hi: 'अविश्वास प्रस्ताव और सदन शक्ति परीक्षण',
    },
    summary: {
      en: 'The Council of Ministers is collectively responsible to the directly elected Lower House; losing a floor vote obligates the government to resign.',
      ml: 'മന്ത്രിസഭ തിരഞ്ഞെടുക്കപ്പെട്ട ലോക്‌സഭയോട് കൂട്ടായി ഉത്തരവാദിയാണ്; സഭയിൽ ഭൂരിപക്ഷം നഷ്ടപ്പെട്ടാൽ സർക്കാർ രാജിവെക്കേണ്ടതുണ്ട്.',
      hi: 'मंत्रिपरिषद सामूहिक रूप से लोक सभा के प्रति उत्तरदायी है; सदन में बहुमत खोने पर सरकार को त्यागपत्र देना पड़ता है।',
    },
    primarySourceUrls: ['https://sansad.in/', 'https://indiacode.nic.in/'],
  },
  {
    slug: 'parliamentary-question-hour-accountability',
    gameSystem: 'mos_sim::parliament::question_hour',
    constitutionalAnchor: 'Lok Sabha Rules of Procedure (Rules 32–54)',
    titles: {
      en: 'Parliamentary Question Hour & Ministerial Accountability',
      ml: 'പാർലമെന്റ് ചോദ്യോത്തര വേളയും മന്ത്രിമാരുടെ ഉത്തരവാദിത്തവും',
      hi: 'संसदीय प्रश्नकाल और मंत्रिस्तरीय जवाबदेही',
    },
    summary: {
      en: 'The opening hour of parliamentary sittings where MPs put Starred (oral) and Unstarred (written) questions directly to Ministers on public administration and policy outcomes.',
      ml: 'ഭരണനടപടികളെയും നയഫലങ്ങളെയും കുറിച്ച് എംപിമാർ മന്ത്രിമാരോട് നേരിട്ട് വാക്കാലുള്ളതും എഴുതിയതുമായ ചോദ്യങ്ങൾ ചോദിക്കുന്ന സഭയുടെ ആദ്യ മണിക്കൂർ.',
      hi: 'संसद की बैठक का पहला घंटा जिसमें सांसद मंत्रियों से प्रशासन और नीति परिणामों पर तारांकित और अतारांकित प्रश्न पूछते हैं।',
    },
    primarySourceUrls: ['https://sansad.in/', 'https://prsindia.org/'],
  },
  {
    slug: 'cag-audit-vs-judicial-verdict',
    gameSystem: 'mos_sim::institutions::audit_and_courts',
    constitutionalAnchor: 'Constitution of India, Articles 148–151',
    titles: {
      en: 'CAG Audit Estimates vs. Judicial Verdicts',
      ml: 'സി.എ.ജി ഓഡിറ്റ് റിപ്പോർട്ടുകൾ vs കോടതി വിധികൾ',
      hi: 'सीएजी ऑडिट रिपोर्ट बनाम न्यायिक निर्णय',
    },
    summary: {
      en: 'The Comptroller and Auditor General audits public expenditure and procedural compliance for Parliament; criminal culpability is adjudicated separately by independent courts.',
      ml: 'പൊതുചെലവുകളും നടപടിക്രമങ്ങളും പാർലമെന്റിനായി സി.എ.ജി ഓഡിറ്റ് ചെയ്യുന്നു; കുറ്റകൃത്യ ഉത്തരവാദിത്തം സ്വതന്ത്ര കോടതികളാണ് വിധിക്കുന്നത്.',
      hi: 'नियंत्रक एवं महालेखा परीक्षक संसद के लिए सार्वजनिक व्यय का ऑडिट करते हैं, जबकि आपराधिक दोषसिद्धि का निर्णय स्वतंत्र न्यायालय करते हैं।',
    },
    primarySourceUrls: ['https://cag.gov.in/', 'https://sci.gov.in/'],
  },
  {
    slug: 'frbm-fiscal-deficit-and-debt-to-gsdp',
    gameSystem: 'mos_sim::fiscal::debt_and_frbm',
    constitutionalAnchor: 'FRBM Act 2003 & Constitution Article 293',
    titles: {
      en: 'FRBM Fiscal Deficit Targets & State Borrowing (Art. 293)',
      ml: 'എഫ്.ആർ.ബി.എം ധനക്കമ്മി ലക്ഷ്യങ്ങളും സംസ്ഥാന കടമെടുപ്പും',
      hi: 'एफआरबीएम राजकोषीय घाटा और राज्य उधारी (अनुच्छेद 293)',
    },
    summary: {
      en: 'Establishes fiscal discipline targets for deficits and debt-to-GDP while Article 293 requires Union consent for State borrowing when a State owes debt to the Union.',
      ml: 'ധനക്കമ്മി, പൊതുകടം എന്നിവയ്ക്ക് പരിധി നിശ്ചയിക്കുന്നു; കേന്ദ്രത്തോട് കടബാധ്യതയുള്ള സംസ്ഥാനങ്ങൾക്ക് കടമെടുക്കാൻ ആർട്ടിക്കിൾ 293 പ്രകാരം കേന്ദ്രാനുമതി ആവശ്യമാണ്.',
      hi: 'राजकोषीय घाटे और ऋण-जीडीपी अनुपात के लक्ष्य तय करता है; अनुच्छेद 293 के तहत केंद्र से ऋण होने पर राज्यों को उधारी हेतु सहमति लेनी होती है।',
    },
    primarySourceUrls: ['https://indiabudget.gov.in/', 'https://rbi.org.in/'],
  },
  {
    slug: 'gst-council-cooperative-federalism',
    gameSystem: 'mos_sim::fiscal::gst_council',
    constitutionalAnchor: 'Constitution of India, Article 279A',
    titles: {
      en: 'GST Council & Cooperative Federalism',
      ml: 'ജി.എസ്.ടി കൗൺസിലും സഹകരണ ഫെഡറലിസവും',
      hi: 'जीएसटी परिषद और सहकारी संघवाद',
    },
    summary: {
      en: 'Joint Union-State constitutional forum deciding GST rates and exemptions by a 3/4 weighted majority (Union holds 1/3 weight; all States collectively hold 2/3 weight).',
      ml: 'ജി.എസ്.ടി നിരക്കുകളും ഇളവുകളും തീരുമാനിക്കുന്ന കേന്ദ്ര-സംസ്ഥാന സംയുക്ത സമിതി; കേന്ദ്രത്തിന് 1/3 വോട്ടും സംസ്ഥാനങ്ങൾക്ക് 2/3 വോട്ടും ഭാരമുണ്ട്.',
      hi: 'जीएसटी दरें और छूट तय करने वाला संघ-राज्य मंच जहाँ तीन-चौथाई भारित बहुमत (केंद्र 1/3, राज्य 2/3) से निर्णय होता है।',
    },
    primarySourceUrls: ['https://gstcouncil.gov.in/', 'https://indiacode.nic.in/'],
  },
  {
    slug: 'central-bank-autonomy-monetary-policy',
    gameSystem: 'mos_sim::institutions::central_bank',
    constitutionalAnchor: 'Reserve Bank of India Act 1934 (Section 7 & MPC)',
    titles: {
      en: 'Central Bank Autonomy & Monetary Stability',
      ml: 'കേന്ദ്ര ബാങ്ക് സ്വയംഭരണവും പണനയ സ്ഥിരതയും',
      hi: 'केंद्रीय बैंक स्वायत्तता और मौद्रिक स्थिरता',
    },
    summary: {
      en: 'Balances independent inflation targeting and financial regulation by the central bank against statutory government consultation powers in exceptional public interest.',
      ml: 'പണപ്പെരുപ്പ നിയന്ത്രണത്തിനുള്ള കേന്ദ്ര ബാങ്കിന്റെ സ്വയംഭരണവും അസാധാരണ സാഹചര്യങ്ങളിലെ സർക്കാർ കൂടിയാലോചന അധികാരവും തമ്മിലുള്ള സന്തുലിതാവസ്ഥ.',
      hi: 'मुद्रास्फीति नियंत्रण के लिए केंद्रीय बैंक की स्वायत्तता और विशेष जनहित में सरकार के परामर्श अधिकार के बीच संतुलन।',
    },
    primarySourceUrls: ['https://rbi.org.in/', 'https://indiacode.nic.in/'],
  },
  {
    slug: 'right-to-information-transparency',
    gameSystem: 'mos_sim::institutions::rti_sunlight',
    constitutionalAnchor: 'Right to Information Act 2005 & Article 19(1)(a)',
    titles: {
      en: 'Right to Information (RTI) & Public Accountability',
      ml: 'വിവരാവകാശ നിയമവും (RTI) പൊതു ഉത്തരവാദിത്തവും',
      hi: 'सूचना का अधिकार (RTI) और सार्वजनिक जवाबदेही',
    },
    summary: {
      en: 'Empowers citizens to request official government records, contract audits, and decision files within statutory timelines to deter administrative opacity.',
      ml: 'സർക്കാർ രേഖകളും കരാർ വിവരങ്ങളും നിശ്ചിത സമയത്തിനുള്ളിൽ ആവശ്യപ്പെടാൻ പൗരന്മാർക്ക് അധികാരം നൽകുന്ന സുതാര്യതാ നിയമം.',
      hi: 'नागरिकों को निर्धारित समय-सीमा में सरकारी अभिलेख, अनुबंध और निर्णय फाइलें प्राप्त करने का अधिकार देता है।',
    },
    primarySourceUrls: ['https://indiacode.nic.in/', 'https://cic.gov.in/'],
  },
  {
    slug: 'grama-sabha-local-self-governance',
    gameSystem: 'mos_sim::party::grassroots_sabha',
    constitutionalAnchor: '73rd & 74th Constitutional Amendments (Articles 243A–243ZG)',
    titles: {
      en: 'Grama Sabha & Local Self-Governance',
      ml: 'ഗ്രാമസഭയും തദ്ദേശ സ്വയംഭരണവും',
      hi: 'ग्राम सभा और स्थानीय स्वशासन',
    },
    summary: {
      en: 'Constitutional third tier of democracy enabling every registered voter in a village or ward to deliberate directly on local budgets, beneficiary lists, and public works.',
      ml: 'ഗ്രാമത്തിലെയോ വാർഡിലെയോ എല്ലാ വോട്ടർമാർക്കും പ്രാദേശിക ബജറ്റുകളിലും വികസന പദ്ധതികളിലും നേരിട്ട് പങ്കെടുക്കാനുള്ള ഭരണഘടനാ വേദി.',
      hi: 'लोकतंत्र का तीसरा संवैधानिक स्तर जहाँ प्रत्येक पंजीकृत मतदाता स्थानीय बजट और जनकार्यों पर प्रत्यक्ष विचार-विमर्श कर सकता है।',
    },
    primarySourceUrls: ['https://indiacode.nic.in/', 'https://panchayat.gov.in/'],
  },
  {
    slug: 'internal-party-democracy-omov-recall',
    gameSystem: 'mos_sim::party::ddf_six_pillars',
    constitutionalAnchor: 'Representation of the People Act 1951 (Section 29A) & Comparative Party Law',
    titles: {
      en: 'Internal Party Democracy, OMOV & Recall Safeguards',
      ml: 'ആഭ്യന്തര പാർട്ടി ജനാധിപത്യം, OMOV, റീകോൾ സംവിധാനങ്ങൾ',
      hi: 'आंतरिक दल लोकतंत्र, OMOV और वापसी सुरक्षा उपाय',
    },
    summary: {
      en: 'Examines how political parties strengthen internal legitimacy via verified One-Member-One-Vote elections, merit filters, independent election authorities, and recall rules.',
      ml: 'പരിശോധിച്ച അംഗങ്ങളുടെ നേരിട്ടുള്ള വോട്ടിംഗ് (OMOV), മെറിറ്റ് മാനദണ്ഡങ്ങൾ, സ്വതന്ത്ര തിരഞ്ഞെടുപ്പ് സമിതി എന്നിവയിലൂടെ പാർട്ടി ജനാധിപത്യം ശക്തിപ്പെടുത്തൽ.',
      hi: 'सत्यापित एक-सदस्य-एक-मत चुनाव, योग्यता मानदंड, स्वतंत्र चुनाव प्राधिकरण और रीकॉल नियमों से दल के भीतर लोकतंत्र मजबूत करने की प्रणाली।',
    },
    primarySourceUrls: ['https://eci.gov.in/', 'https://lawcommissionofindia.nic.in/'],
  },
  {
    slug: 'electoral-finance-disclosure-article-19',
    gameSystem: 'mos_sim::party::fiscal_transparency',
    constitutionalAnchor: 'Constitution Article 19(1)(a) & Supreme Court Electoral Disclosure Doctrine',
    titles: {
      en: 'Electoral Finance Transparency & Voter Right to Know',
      ml: 'തിരഞ്ഞെടുപ്പ് ഫണ്ട് സുതാര്യതയും വോട്ടറുടെ അറിയാനുള്ള അവകാശവും',
      hi: 'चुनावी वित्त पारदर्शिता और मतदाता का जानने का अधिकार',
    },
    summary: {
      en: 'Constitutional jurisprudence affirming that voters have a fundamental right under Article 19(1)(a) to know major political funding sources to guard against quid pro quo capture.',
      ml: 'വലിയ രാഷ്ട്രീയ സംഭാവനകളുടെ ഉറവിടം അറിയാനുള്ള വോട്ടർമാരുടെ അവകാശം ആർട്ടിക്കിൾ 19(1)(a) പ്രകാരം മൗലികമാണെന്ന് വ്യക്തമാക്കുന്ന ഭരണഘടനാ തത്വം.',
      hi: 'अनुच्छेद 19(1)(a) के तहत मतदाताओं को बड़े राजनीतिक चंदे के स्रोतों की जानकारी पाने का मौलिक अधिकार सुनिश्चित करने वाला संवैधानिक सिद्धांत।',
    },
    primarySourceUrls: ['https://sci.gov.in/', 'https://eci.gov.in/'],
  },
];
