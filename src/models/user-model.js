const { STORAGE_KEYS, getStorage } = require('../lib/storage');

// Task: T004
const USER_ROLES = Object.freeze({
  AUTHOR: 'AUTHOR',
  EDITOR: 'EDITOR',
  ADMIN: 'ADMIN',
  REFEREE: 'REFEREE'
});

// Task: T004
function normalizeRole(role) {
  const normalized = String(role || '').trim().toUpperCase();
  return USER_ROLES[normalized] || USER_ROLES.AUTHOR;
}

class UserModel {
  // Task: T005
  constructor(storage = getStorage()) {
    this.storage = storage;
  }

  // Task: T013
  getUsers() {
    const users = this.storage.readJson(STORAGE_KEYS.USERS, []);
    return users.map((user) => ({
      ...user,
      role: normalizeRole(user.role)
    }));
  }

  // Task: T013
  saveUsers(users) {
    this.storage.writeJson(STORAGE_KEYS.USERS, users);
  }

  // Task: T013
  createUser(user) {
    const users = this.getUsers();
    const nextUser = {
      ...user,
      role: normalizeRole(user.role)
    };
    users.push(nextUser);
    this.saveUsers(users);
    return nextUser;
  }

  // Task: T013
  findByUsername(username) {
    if (!username) {
      return null;
    }

    const normalized = String(username).trim().toLowerCase();
    return this.getUsers().find((user) => String(user.username).trim().toLowerCase() === normalized) || null;
  }

  // Task: T013
  findById(userId) {
    return this.getUsers().find((user) => user.userId === userId) || null;
  }

  // Task: T005
  findByRole(role) {
    const normalizedRole = normalizeRole(role);
    return this.getUsers().filter((user) => normalizeRole(user.role) === normalizedRole);
  }

  // Task: T013
  verifyCredentials(username, password) {
    const user = this.findByUsername(username);

    if (!user || user.status === 'disabled') {
      return null;
    }

    const isValid = user.passwordHash === password || user.password === password;
    return isValid ? user : null;
  }

  // Task: T014
  setCurrentSession(session) {
    this.storage.writeJson(STORAGE_KEYS.ACTIVE_SESSION, session);
    return session;
  }

  // Task: T014
  createSession(user) {
    const now = Date.now();
    const session = {
      sessionId: `sess_${now}_${Math.random().toString(16).slice(2, 10)}`,
      userId: user.userId,
      role: normalizeRole(user.role),
      createdAt: new Date(now).toISOString(),
      expiresAt: new Date(now + 4 * 60 * 60 * 1000).toISOString(),
      homePath: '/home'
    };

    return this.setCurrentSession(session);
  }

  // Task: T014
  getCurrentSession() {
    const session = this.storage.readJson(STORAGE_KEYS.ACTIVE_SESSION, null);

    if (!session) {
      return null;
    }

    if (session.expiresAt && new Date(session.expiresAt).getTime() < Date.now()) {
      this.clearCurrentSession();
      return null;
    }

    return session;
  }

  // Task: T014
  clearCurrentSession() {
    this.storage.removeItem(STORAGE_KEYS.ACTIVE_SESSION);
  }

  // Task: T014
  isLoggedIn() {
    return Boolean(this.getCurrentSession());
  }
}

module.exports = {
  UserModel,
  USER_ROLES
};
