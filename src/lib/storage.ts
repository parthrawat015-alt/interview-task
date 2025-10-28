const STORAGE_KEYS = {
  SELECTED_FILE_ID: 'selectedFileId',
  DASHBOARD_PAGE: 'dashboardPage',
  DASHBOARD_SEARCH: 'dashboardSearch',
  DASHBOARD_SORT: 'dashboardSort',
} as const;

export const storage = {
  setSelectedFileId: (id: string | null) => {
    if (id) {
      localStorage.setItem(STORAGE_KEYS.SELECTED_FILE_ID, id);
    } else {
      localStorage.removeItem(STORAGE_KEYS.SELECTED_FILE_ID);
    }
  },

  getSelectedFileId: (): string | null => {
    return localStorage.getItem(STORAGE_KEYS.SELECTED_FILE_ID);
  },

  setDashboardPage: (page: number) => {
    localStorage.setItem(STORAGE_KEYS.DASHBOARD_PAGE, page.toString());
  },

  getDashboardPage: (): number => {
    const page = localStorage.getItem(STORAGE_KEYS.DASHBOARD_PAGE);
    return page ? parseInt(page, 10) : 1;
  },

  setDashboardSearch: (search: string) => {
    localStorage.setItem(STORAGE_KEYS.DASHBOARD_SEARCH, search);
  },

  getDashboardSearch: (): string => {
    return localStorage.getItem(STORAGE_KEYS.DASHBOARD_SEARCH) || '';
  },

  setDashboardSort: (sort: { column: string; direction: 'asc' | 'desc' }) => {
    localStorage.setItem(STORAGE_KEYS.DASHBOARD_SORT, JSON.stringify(sort));
  },

  getDashboardSort: (): { column: string; direction: 'asc' | 'desc' } => {
    const sort = localStorage.getItem(STORAGE_KEYS.DASHBOARD_SORT);
    return sort ? JSON.parse(sort) : { column: 'uploaded_date', direction: 'desc' };
  },
};
