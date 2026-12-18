'use strict';

const {
  buildAccountNavigation,
  buildPublicNavigation,
  allAccountPaths,
} = require('../assistantNavigation');

const pathsFor = (role) => buildAccountNavigation(role, 'en').map((entry) => entry.path);

describe('assistant navigation catalog', () => {
  test('gives every signed-in role its common pages only when allowed', () => {
    for (const role of ['partner_staff', 'laca_officer', 'placa_officer', 'placa_director', 'admin']) {
      const paths = pathsFor(role);
      expect(paths).toEqual(expect.arrayContaining(['/dashboard', '/assistant', '/help', '/documents', '/notifications']));
    }
    expect(pathsFor('unknown_role')).toEqual([]);
  });

  test('limits programme pages to programme roles and keeps admin outside them', () => {
    const programmePaths = ['/reports', '/workplans', '/organizations', '/support', '/programmes', '/funding', '/equipment'];

    for (const role of ['partner_staff', 'laca_officer', 'placa_officer', 'placa_director']) {
      expect(pathsFor(role)).toEqual(expect.arrayContaining(programmePaths));
    }
    expect(pathsFor('admin')).not.toEqual(expect.arrayContaining(programmePaths));
  });

  test('only exposes PLACA, user-management and admin pages to the right roles', () => {
    expect(pathsFor('partner_staff')).not.toContain('/guide-editor');
    expect(pathsFor('partner_staff')).not.toContain('/users');
    expect(pathsFor('partner_staff')).not.toContain('/audit-logs');
    expect(pathsFor('laca_officer')).not.toContain('/guide-editor');
    expect(pathsFor('laca_officer')).not.toContain('/audit-logs');

    for (const role of ['placa_officer', 'placa_director']) {
      expect(pathsFor(role)).toEqual(expect.arrayContaining(['/guide-editor', '/users']));
      expect(pathsFor(role)).not.toContain('/audit-logs');
    }

    expect(pathsFor('admin')).toEqual(expect.arrayContaining(['/users', '/audit-logs']));
    expect(pathsFor('admin')).not.toContain('/guide-editor');
  });

  test('public navigation has only public section anchors and never an account route', () => {
    const publicNav = buildPublicNavigation('en');
    expect(publicNav.map((entry) => entry.path)).toEqual(
      expect.arrayContaining(['/#about', '/#results', '/#how-reporting-works', '/#contact'])
    );
    for (const entry of publicNav) {
      expect(entry.path.startsWith('/#')).toBe(true);
      expect(allAccountPaths()).not.toContain(entry.path);
    }
    expect(publicNav.map((entry) => entry.path)).not.toContain('/dashboard');
    expect(publicNav.map((entry) => entry.path)).not.toContain('/reports');
  });

  test('localizes labels and descriptions for Hausa', () => {
    const reports = buildAccountNavigation('partner_staff', 'ha').find(
      (entry) => entry.path === '/reports'
    );
    expect(reports.label).toBe('Rahotanni');
    expect(reports.description).toMatch(/Jimillar/i);

    const results = buildPublicNavigation('ha').find((entry) => entry.path === '/#results');
    expect(results.label).toBe('Sakamakon da aka wallafa');
  });
});
