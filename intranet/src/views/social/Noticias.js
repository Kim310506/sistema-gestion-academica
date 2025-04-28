import comunicado1 from '../../assets/images/noticias/comunicado1.png';
import comunicado2 from '../../assets/images/noticias/comunicado2.png';
import comunicado3 from '../../assets/images/noticias/comunicado3.jpeg';
import comunicado4 from '../../assets/images/noticias/comunicado4.png';
import comunicado5 from '../../assets/images/noticias/comunicado5.jpeg';

export default function Anuncios() {
  const images = [
    { id: 1, src: comunicado1 },
    { id: 2, src: comunicado2 },
    { id: 3, src: comunicado3 },
    { id: 4, src: comunicado4 },
    { id: 5, src: comunicado5 },
  ];

  return (
    <div className="p-8 bg-gray-100 min-vh-100">
      <h2 className="text-6xl font-bold mb-8 text-center">Anuncios</h2>

      <div className="row">
        {images.map((image) => (
          <div
            key={image.id}
            className="col-6 col-md-3 mb-4"
          >
            <div className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition">
              <div className="h-32 overflow-hidden bg-transparent text-end">
                <img
                  src={image.src}
                  alt={`Anuncio ${image.id}`}
                  className="object-cover h-100 w-100"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
