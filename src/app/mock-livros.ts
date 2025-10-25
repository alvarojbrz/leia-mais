import { Livro } from './componentes/livro/livro';

export const livros: Livro[] = [
  {
    titulo: "A Sombra do Vento",
    autoria: "Carlos Ruiz Zafón",
    imagem: "https://images-na.ssl-images-amazon.com/images/I/81eB+7+CkUL.jpg",
    favorito: true,
    genero: {
      id: 1,
      value: "Ficção",
      livros: []
    }
  },
  {
    titulo: "Duna",
    autoria: "Frank Herbert",
    imagem: "https://m.media-amazon.com/images/I/91A3E4t1A3L.jpg",
    favorito: false,
    genero: {
      id: 2,
      value: "Ficção Científica",
      livros: []
    }
  },
  {
    titulo: "O Conto da Aia",
    autoria: "Margaret Atwood",
    imagem: "https://m.media-amazon.com/images/I/81Yq1mVt9EL.jpg",
    favorito: true,
    genero: {
      id: 3,
      value: "Distopia",
      livros: []
    }
  },
  {
    titulo: "Sapiens: Uma Breve História da Humanidade",
    autoria: "Yuval Noah Harari",
    imagem: "https://m.media-amazon.com/images/I/81z8cG8hJfL.jpg",
    favorito: false,
    genero: {
      id: 4,
      value: "História",
      livros: []
    }
  },
  {
    titulo: "A Revolução dos Bichos",
    autoria: "George Orwell",
    imagem: "https://m.media-amazon.com/images/I/71kxa1-0mfL.jpg",
    favorito: true,
    genero: {
      id: 5,
      value: "Satírica / Política",
      livros: []
    }
  }
];
