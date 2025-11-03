import { useEffect, useState } from 'react';
import axios from 'axios';
import { getToken } from '../../utils/token';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './Home.css';

function Home() {
  const [usuario, setUsuario] = useState(null);
  const [ministerios, setMinisterios] = useState([]);

  useEffect(() => {
    const token = getToken();
    if (!token) return;

    axios.get('http://localhost:3001/api/protected', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setUsuario(res.data.usuario))
    .catch(() => alert('Token inválido o expirado'));
  }, []);

  useEffect(() => {
  axios.get('http://localhost:3001/api/meta/ministerios')
    .then(res => {
      console.log(res.data);
      setMinisterios(res.data);
    })
    .catch(() => alert('Error al cargar ministerios'));
}, []);


  return (
    <div className="home-wrapper">
      {usuario ? <h1 className="bienvenida">Bienvenido, {usuario.Nombre}</h1> : <p>Cargando...</p>}

      <h2 className="titulo-seccion">Ministerios</h2>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={3}
        navigation
        pagination={{ clickable: true }}
        loop={true}
        autoplay={{ delay: 3000 }}
        className="swiper-container"
      >
        {ministerios.map((m) => (
          <SwiperSlide key={m.MinisterioID}>
            <div className="slide-card">
              <img
                src={m.ImagenURL}
                alt={m.NombreMinisterio}
                onError={e => e.target.src = '/ministerios/default.jpg'}
              />
              <p>{m.NombreMinisterio}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default Home;
