export interface EventItem {
  id: number;
  title: string;
  category: string;
  date: string;
  place: string;
  price: number;
  imageUrl: string;
  description: string;
}

export const EVENTS: EventItem[] = [
  {
    id: 1,
    title: 'Les idées prennent forme',
    category: 'Atelier',
    date: '2027-01-08T17:30:00',
    place: 'Studio créatif · Campus Nord',
    price: 0,
    imageUrl:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1100&q=85',
    description:
      'Une session pratique pour transformer une idée en projet. Au programme : brainstorming en équipe, prototypage rapide et conseils pour donner vie à vos concepts. Tout le matériel est fourni.',
  },
  {
    id: 2,
    title: 'Le futur du numérique',
    category: 'Conférence',
    date: '2027-01-14T18:00:00',
    place: 'Amphithéâtre Simone Veil',
    price: 8,
    imageUrl:
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1100&q=85',
    description:
      'Des intervenants passionnés décryptent les tendances qui transforment nos usages et nos métiers. La conférence se terminera par un échange ouvert avec le public.',
  },
  {
    id: 3,
    title: 'Le campus en mouvement',
    category: 'Sport',
    date: '2027-01-18T10:00:00',
    place: 'Complexe sportif universitaire',
    price: 0,
    imageUrl:
      'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=1100&q=85',
    description:
      'Une matinée sportive et conviviale ouverte à tous les niveaux : relais, mini-tournois et défis en équipe. Venez bouger, rencontrer du monde et partager un brunch après l’effort.',
  },
  {
    id: 4,
    title: 'Saveurs du monde',
    category: 'Rencontre',
    date: '2027-01-22T19:00:00',
    place: 'Maison des associations',
    price: 12,
    imageUrl:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1100&q=85',
    description:
      'Une grande tablée pour découvrir les spécialités apportées par les associations étudiantes. Une soirée chaleureuse pour voyager, discuter et faire de nouvelles rencontres.',
  },
  {
    id: 5,
    title: 'Code & café',
    category: 'Atelier',
    date: '2027-01-27T16:00:00',
    place: 'La Fabrique · Bâtiment B',
    price: 5,
    imageUrl:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1100&q=85',
    description:
      'Apprenez les bases du développement web dans une ambiance détendue. Des mentors vous accompagnent pas à pas, que vous écriviez votre première ligne de code ou cherchiez un nouveau défi.',
  },
  {
    id: 6,
    title: 'La scène est à vous',
    category: 'Rencontre',
    date: '2027-02-03T20:00:00',
    place: 'Café du Théâtre',
    price: 7,
    imageUrl:
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1100&q=85',
    description:
      'Musique, poésie, stand-up et surprises : la scène ouverte du campus célèbre les talents étudiants. Inscrivez-vous pour participer ou venez simplement profiter du spectacle.',
  },
];
