'use strict';

/**
 * Server-owned navigation guide for the AI assistant.
 *
 * The model never decides what a person is allowed to see. The service filters
 * this catalog from the authenticated database user's role (and uses only the
 * public list for anonymous visitors) before building the Gemini prompt. The
 * response is also filtered against the same list before it leaves the server.
 *
 * Keep these role groups aligned with client/src/utils/roles.js,
 * client/src/components/layout/AppShell.jsx and client/src/components/ProtectedRoute.jsx.
 */

const ROLE_GROUPS = {
  allSignedIn: ['partner_staff', 'laca_officer', 'placa_officer', 'placa_director', 'admin'],
  programme: ['partner_staff', 'laca_officer', 'placa_officer', 'placa_director'],
  placa: ['placa_officer', 'placa_director'],
  userManagement: ['placa_officer', 'placa_director', 'admin'],
  admin: ['admin'],
};

const PUBLIC_NAVIGATION = [
  {
    path: '/#about',
    label: { en: 'About PLACA', ha: 'Game da PLACA' },
    description: {
      en: 'PLACA mandate, vision, mission and role in the HIV response.',
      ha: 'Aikin PLACA, hangowa, manufa da rawar da take takawa a yaƙin HIV.',
    },
  },
  {
    path: '/#what-we-do',
    label: { en: 'What PLACA does', ha: 'Abin da PLACA ke yi' },
    description: {
      en: 'Coordination, data and reporting, partner support and community engagement.',
      ha: 'Haɗin kai, bayanai da rahoto, tallafin abokan hulɗa da haɗin gwiwar al’umma.',
    },
  },
  {
    path: '/#coverage',
    label: { en: 'Coverage', ha: 'Yankunan aiki' },
    description: {
      en: 'The 17 Local Government Areas covered by PLACA.',
      ha: 'Ƙananan hukumomi 17 da PLACA ke rufewa.',
    },
  },
  {
    path: '/#results',
    label: { en: 'Published results', ha: 'Sakamakon da aka wallafa' },
    description: {
      en: 'Approved counts-only HIV programme results by period, LGA and indicator.',
      ha: 'Lambobin shirin HIV da aka amince da su kawai bisa lokaci, LGA da alama.',
    },
  },
  {
    path: '/#highlights',
    label: { en: 'Programme highlights', ha: 'Manyan ayyukan shirye-shirye' },
    description: {
      en: 'Approved highlights of prevention, treatment, care and system strengthening work.',
      ha: 'Manyan ayyukan rigakafi, magani, kulawa da ƙarfafa tsarin da aka amince da su.',
    },
  },
  {
    path: '/#how-reporting-works',
    label: { en: 'How reporting works', ha: 'Yadda rahoto ke aiki' },
    description: {
      en: 'How partners and LACAs submit aggregate counts and how PLACA reviews and publishes them.',
      ha: 'Yadda abokan hulɗa da LACA suke mika jimillar lambobi da yadda PLACA ke dubawa da wallafawa.',
    },
  },
  {
    path: '/#contact',
    label: { en: 'Contact PLACA', ha: 'Tuntuɓi PLACA' },
    description: {
      en: 'PLACA secretariat address and office hours in Jos.',
      ha: 'Adireshin sakatariyar PLACA da lokutan aiki a Jos.',
    },
  },
];

const ACCOUNT_NAVIGATION = [
  {
    path: '/dashboard',
    roles: ROLE_GROUPS.allSignedIn,
    label: { en: 'Dashboard', ha: 'Dashboard' },
    description: {
      en: 'Your starting page with the main summary and quick links.',
      ha: 'Shafinka na farko da taƙaitaccen bayani da hanyoyin shiga cikin sauri.',
    },
  },
  {
    path: '/assistant',
    roles: ROLE_GROUPS.allSignedIn,
    label: { en: 'AI assistant', ha: 'Mataimakin AI' },
    description: {
      en: 'Full assistant page with saved conversations and voice controls.',
      ha: 'Cikakken shafin mataimaki da tattaunawa da aka adana da na’urorin murya.',
    },
  },
  {
    path: '/help',
    roles: ROLE_GROUPS.allSignedIn,
    label: { en: 'Help library', ha: 'Laburaren taimako' },
    description: {
      en: 'Guides, frequently asked questions and reporting help.',
      ha: 'Jagorori, tambayoyin da ake yawan yi da taimakon rahoto.',
    },
  },
  {
    path: '/documents',
    roles: ROLE_GROUPS.allSignedIn,
    label: { en: 'Documents', ha: 'Takardu' },
    description: {
      en: 'Shared reference documents, templates and guidance.',
      ha: 'Takardun tunani, samfura da jagororin da aka raba.',
    },
  },
  {
    path: '/notifications',
    roles: ROLE_GROUPS.allSignedIn,
    label: { en: 'Notifications', ha: 'Sanarwa' },
    description: {
      en: 'Account and workflow notifications such as report review updates.',
      ha: 'Sanarwar asusu da ayyuka kamar sabuntawar duba rahoto.',
    },
  },
  {
    path: '/organizations',
    roles: ROLE_GROUPS.programme,
    label: { en: 'Organizations', ha: 'Ƙungiyoyi' },
    description: {
      en: 'Partner organizations and their details.',
      ha: 'Ƙungiyoyin abokan hulɗa da bayanansu.',
    },
  },
  {
    path: '/workplans',
    roles: ROLE_GROUPS.programme,
    label: { en: 'Workplans', ha: 'Shirye-shiryen aiki' },
    description: {
      en: 'Annual and periodic workplans for the HIV response.',
      ha: 'Shirye-shiryen aikin shekara-shekara da na lokaci-lokaci na yaƙin HIV.',
    },
  },
  {
    path: '/reports',
    roles: ROLE_GROUPS.programme,
    label: { en: 'Reports', ha: 'Rahotanni' },
    description: {
      en: 'Create, save, submit and review aggregate programme reports.',
      ha: 'Ƙirƙira, adana, mika da duba jimillar rahotannin shirye-shirye.',
    },
  },
  {
    path: '/support',
    roles: ROLE_GROUPS.programme,
    label: { en: 'Support requests', ha: 'Buƙatun tallafi' },
    description: {
      en: 'Ask for help and follow up on support requests.',
      ha: 'Neman taimako da bin diddigin buƙatun tallafi.',
    },
  },
  {
    path: '/programmes',
    roles: ROLE_GROUPS.programme,
    label: { en: 'Programmes', ha: 'Shirye-shirye' },
    description: {
      en: 'HIV programme activities and intervention areas.',
      ha: 'Ayyukan shirin HIV da fannonin sa baki.',
    },
  },
  {
    path: '/funding',
    roles: ROLE_GROUPS.programme,
    label: { en: 'Funding', ha: 'Kudade' },
    description: {
      en: 'Funding information and records for programme work.',
      ha: 'Bayanan kudade da rikodin ayyukan shirye-shirye.',
    },
  },
  {
    path: '/equipment',
    roles: ROLE_GROUPS.programme,
    label: { en: 'Equipment', ha: 'Kayan aiki' },
    description: {
      en: 'Equipment records and support resources.',
      ha: 'Rikodin kayan aiki da albarkatun tallafi.',
    },
  },
  {
    path: '/guide-editor',
    roles: ROLE_GROUPS.placa,
    label: { en: 'Guide editor', ha: 'Editan jagora' },
    description: {
      en: 'Create and edit help guides for platform users.',
      ha: 'Ƙirƙira da gyara jagororin taimako ga masu amfani da dandalin.',
    },
  },
  {
    path: '/users',
    roles: ROLE_GROUPS.userManagement,
    label: { en: 'Users', ha: 'Masu amfani' },
    description: {
      en: 'Manage user accounts and roles.',
      ha: 'Gudanar da asusun masu amfani da matsayansu.',
    },
  },
  {
    path: '/audit-logs',
    roles: ROLE_GROUPS.admin,
    label: { en: 'Audit logs', ha: 'Rikodin dubawa' },
    description: {
      en: 'Read-only history of platform actions.',
      ha: 'Tarihin ayyukan dandalin da za a iya karantawa kawai.',
    },
  },
];

function localized(value, language) {
  if (!value) return '';
  return value[language] || value.en;
}

function buildAccountNavigation(role, language = 'en') {
  return ACCOUNT_NAVIGATION.filter((entry) => entry.roles.includes(role)).map((entry) => ({
    path: entry.path,
    label: localized(entry.label, language),
    description: localized(entry.description, language),
  }));
}

function buildPublicNavigation(language = 'en') {
  return PUBLIC_NAVIGATION.map((entry) => ({
    path: entry.path,
    label: localized(entry.label, language),
    description: localized(entry.description, language),
  }));
}

function allAccountPaths() {
  return ACCOUNT_NAVIGATION.map((entry) => entry.path);
}

module.exports = {
  PUBLIC_NAVIGATION,
  ACCOUNT_NAVIGATION,
  buildAccountNavigation,
  buildPublicNavigation,
  allAccountPaths,
};
