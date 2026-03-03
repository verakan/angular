export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  genre: string;
  rating: number;
  coverUrl?: string;
}

export const BOOKS_MOCK: Book[] = [
  {
    id: 1,
    title: 'Шестерка воронов',
    author: 'Ли Бардуго',
    year: 2015,
    genre: 'Фентези',
    rating: 5,
    coverUrl: 'assets/images/shestorka-voronov.jpg'  
  },
  {
    id: 2,
    title: 'Четвертое крыло',
    author: 'Ребекка Яррос',
    year: 2023,
    genre: 'Фентези',
    rating: 4,
    coverUrl: 'assets/images/chetvertoe-krylo.jpg' 
  },
  {
    id: 3,
    title: 'Психбольница в руках пациентов',
    author: 'Алан Купер',
    year: 2018,
    genre: 'IT-образование',
    rating: 5,
    coverUrl: 'assets/images/psihbolnica.jpg'  
  },
  {
    id: 4,
    title: 'Кладбище домашних животных',
    author: 'Стивен Кинг',
    year: 2016,
    genre: 'Ужасы',
    rating: 5,
    coverUrl: 'assets/images/kladbische.jpg'  
  },
  {
    id: 5,
    title: 'Убийство в Восточном экспрессе',
    author: 'Агата Кристи',
    year: 2019,
    genre: 'Детектив',
    rating: 5,
    coverUrl: 'assets/images/ubijstvo-express.jpg'  
  },
  {
    id: 6,
    title: 'Собака Баскервилей',
    author: 'Артур Конан Дойл',
    year: 2022,
    genre: 'Детектив',
    rating: 4,
    coverUrl: 'assets/images/sobaka-baskervilei.jpg' 
  },
  {
    id: 7,
    title: 'Дюна',
    author: 'Фрэнк Герберт',
    year: 2021,
    genre: 'Фантастика',
    rating: 5,
    coverUrl: 'assets/images/dune.jpg'  
  },
  {
    id: 8,
    title: 'Стеклянный трон',
    author: 'Сара Маас',
    year: 2022,
    genre: 'Фентези',
    rating: 5,
    coverUrl: 'assets/images/steklyannyi-tron.jpg'  
  },
  {
    id: 9,
    title: 'Голодные игры',
    author: 'Сьюзен Коллинз',
    year: 2022,
    genre: 'Антиутопия',
    rating: 5,
    coverUrl: 'assets/images/golodnye-igry.jpg'  
  },
  {
    id: 10,
    title: 'Моя вина',
    author: 'Мерседес Рон',
    year: 2023,
    genre: 'Роман',
    rating: 4,
    coverUrl: 'assets/images/moya-vina.jpg'  
  }
];