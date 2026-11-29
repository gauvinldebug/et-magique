import { MATIERES } from '../data/site';
import { aDesAnnales } from './annales-autres';
export const cheminsMatieres = () => MATIERES.filter((m) => m.active).map((m) => ({ params: { matiere: m.slug }, props: { matiere: m } }));
// Annales et planning du bac : seulement pour les matières qui les ont.
export const cheminsMatieresBac = () => cheminsMatieres().filter((c) => c.props.matiere.bac);
// Page Annales : les matières du bac (maths) et celles qui ont des annales en liens.
export const cheminsAnnales = () => cheminsMatieres().filter((c) => c.props.matiere.bac || aDesAnnales(c.props.matiere.slug));
