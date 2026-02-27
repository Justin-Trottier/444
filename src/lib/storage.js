// Task: T005
const STORAGE_KEYS = {
  USERS: 'cms_users',
  ACTIVE_SESSION: 'cms_active_session',
  MANUSCRIPTS: 'cms_manuscripts',
  // Task: T005
  REVIEWS: 'cms_reviews',
  // Task: T005
  SCHEDULE_REQUESTS: 'cms_schedule_requests',
  // Task: T005
  GENERATED_SCHEDULES: 'cms_generated_schedules',
  // Task: T005
  SCHEDULE_DISPATCHES: 'cms_schedule_dispatches',
  // Task: T005
  SCHEDULE_EDIT_REQUESTS: 'cms_schedule_edit_requests',
  // Task: T005
  FINAL_SCHEDULE_VERSIONS: 'cms_final_schedule_versions',
  // Task: T005
  PUBLISHED_SCHEDULE: 'cms_published_schedule',
  // Task: T005
  ATTENDANCE_PAYMENT_ATTEMPTS: 'cms_attendance_payment_attempts',
  // Task: T005
  ATTENDANCE_REGISTRATIONS: 'cms_attendance_registrations',
  // Task: T005
  ATTENDANCE_TICKETS: 'cms_attendance_tickets'
};

function createMemoryStorage() {
  const data = new Map();

  return {
    getItem(key) {
      return data.has(key) ? data.get(key) : null;
    },
    setItem(key, value) {
      data.set(key, String(value));
    },
    removeItem(key) {
      data.delete(key);
    }
  };
}

class Storage {
  // Task: T005
  constructor(driver) {
    this.driver = driver || Storage.resolveDriver();
  }

  static resolveDriver() {
    if (typeof globalThis.localStorage !== 'undefined') {
      return globalThis.localStorage;
    }

    if (!globalThis.__CMS_MEMORY_STORAGE__) {
      globalThis.__CMS_MEMORY_STORAGE__ = createMemoryStorage();
    }

    return globalThis.__CMS_MEMORY_STORAGE__;
  }

  getItem(key) {
    return this.driver.getItem(key);
  }

  setItem(key, value) {
    this.driver.setItem(key, value);
  }

  removeItem(key) {
    this.driver.removeItem(key);
  }

  // Task: T005
  readJson(key, fallbackValue) {
    const raw = this.getItem(key);

    if (!raw) {
      return fallbackValue;
    }

    try {
      return JSON.parse(raw);
    } catch (_error) {
      return fallbackValue;
    }
  }

  // Task: T005
  writeJson(key, value) {
    this.setItem(key, JSON.stringify(value));
  }
}

let storageSingleton;

function getStorage() {
  if (!storageSingleton) {
    storageSingleton = new Storage();
  }

  return storageSingleton;
}

function resetStorageSingleton() {
  storageSingleton = undefined;
}

module.exports = {
  STORAGE_KEYS,
  Storage,
  getStorage,
  resetStorageSingleton
};
