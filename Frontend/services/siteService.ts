import { SiteData } from '../types';

const API_BASE_URL = 'http://localhost:3005/api';

export const siteService = {
  /**
   * Récupère l'intégralité des données du site
   */
  async getSiteData(): Promise<SiteData | null> {
    try {
      const response = await fetch(`${API_BASE_URL}/site-data`);
      if (!response.ok) return null;
      return await response.json();
    } catch (error) {
      console.warn('SiteData not found on server, using default.');
      return null;
    }
  },

  /**
   * Sauvegarde l'intégralité des données du site
   */
  async saveSiteData(siteData: SiteData): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/site-data`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(siteData),
      });
      return response.ok;
    } catch (error) {
      console.error('Error saving SiteData:', error);
      return false;
    }
  }
};
