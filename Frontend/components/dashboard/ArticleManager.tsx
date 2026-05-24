import React from 'react'; // Importation de React
import { FileText, Plus, FileEdit, X } from 'lucide-react'; // Importation des icônes
import { Language, SiteData, Article } from '../../types'; // Importation des types

/**
 * Interface pour les propriétés du composant ArticleManager
 * Gère les articles éditoriaux du site
 */
interface ArticleManagerProps {
  siteData: SiteData; // Données globales du site
  lang: Language; // Langue de l'interface admin
  isRtl: boolean; // Direction du texte (RTL pour l'arabe)
  t: any; // Traductions
  openArticleEditor: (article?: Article) => void; // Fonction pour ouvrir l'éditeur d'article
  handleDeleteArticle: (id: string) => void; // Fonction pour supprimer un article
}

/**
 * Composant ArticleManager : Administration des articles et contenus éditoriaux
 */
const ArticleManager: React.FC<ArticleManagerProps> = ({
  siteData,
  lang,
  isRtl,
  t,
  openArticleEditor,
  handleDeleteArticle
}) => {
  return (
    <>
      {/* Conteneur principal avec design premium */}
      <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-10 relative overflow-hidden" dir={t.dir}>
        
        {/* Motif décoratif en fond */}
        <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>

        {/* En-tête : Titre et Bouton Ajouter */}
        <div className={`flex justify-between items-center relative z-10 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
          <div>
            <h2 className="text-[22px] font-black text-slate-900 uppercase tracking-tight">
              {t.dashboard.articles}
            </h2>
            <p className="amiri-font text-slate-400 text-sm mt-1">
              {lang === 'ar' ? 'تحرير وصياغة المقالات التحريرية الرسمية.' : 'Author and broadcast official editorial content.'}
            </p>
          </div>
          
          {/* Bouton pour ajouter un nouvel article */}
          <button
            onClick={() => openArticleEditor()}
            className={`flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl text-[11px] font-black shadow-lg hover:scale-105 active:scale-95 transition-all uppercase tracking-widest ${isRtl ? 'flex-row-reverse' : ''}`}
          >
            <Plus size={18} /> {t.dashboard.common.add_article}
          </button>
        </div>

        {/* Liste ou Grille d'articles */}
        <div className="space-y-6 relative z-10">
          {(siteData.articles || []).length === 0 ? (
            /* État vide si aucun article */
            <div className="py-20 text-center bg-slate-50 rounded-[2.5rem] border border-dashed border-slate-200">
              <FileText size={48} className="mx-auto text-blue-600/20 mb-4 animate-pulse" />
              <p className="text-slate-400 font-black uppercase tracking-widest text-[11px]">
                {t.dashboard.common.no_data}
              </p>
            </div>
          ) : (
            /* Grille responsive pour les articles existants */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {siteData.articles?.map(article => (
                <div 
                  key={article.id} 
                  className="p-6 bg-slate-50 border border-slate-100 rounded-3xl flex justify-between items-center group hover:bg-blue-50 transition-all"
                >
                  <div className="flex items-center gap-4">
                    {/* Miniature de l'article */}
                    <div className="w-16 h-16 rounded-2xl overflow-hidden border border-slate-200">
                      <img 
                        src={article.imageUrl || '/assets/images/hero_bg.jpg'} 
                        className="w-full h-full object-cover" 
                        alt="" 
                      />
                    </div>
                    {/* Infos article (Titre, Catégorie, Date) */}
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm line-clamp-1">
                        {article.title[lang] || article.title.fr}
                      </h4>
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">
                        {article.category} • {article.date}
                      </p>
                    </div>
                  </div>
                  
                  {/* Actions (Éditer / Supprimer) */}
                  <div className="flex gap-2">
                    <button 
                      onClick={() => openArticleEditor(article)} 
                      className="p-2 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all"
                    >
                      <FileEdit size={16} />
                    </button>
                    <button 
                      onClick={() => handleDeleteArticle(article.id)} 
                      className="p-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all"
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ArticleManager; // Exportation
