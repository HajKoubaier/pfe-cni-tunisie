import { MenuItem } from '../types';

const API_BASE_URL = 'http://localhost:3005/api';

export const menuService = {
  /**
   * Récupère le menu depuis le backend
   */
  async getMenus(): Promise<MenuItem[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/menus`);
      if (!response.ok) throw new Error('Erreur lors du chargement du menu');
      return await response.json();
    } catch (error) {
      console.error('MenuService.getMenus:', error);
      throw error;
    }
  },

  /**
   * Sauvegarde la structure complète du menu dans le backend
   */
  async saveMenus(menus: MenuItem[]): Promise<any> {
    try {
      const response = await fetch(`${API_BASE_URL}/menus`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(menus),
      });
      if (!response.ok) throw new Error('Erreur lors de la sauvegarde du menu');
      return await response.json();
    } catch (error) {
      console.error('MenuService.saveMenus:', error);
      throw error;
    }
  }
};
