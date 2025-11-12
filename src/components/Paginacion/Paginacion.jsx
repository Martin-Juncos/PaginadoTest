/* eslint-disable react/prop-types */
import styles from "./Paginacion.module.css";
function Paginacion({
  productosPorPagina,
  paginaActual,
  setPaginaActual,
  totalDeProductos,
}) {
  const numeros = [];
  const hastaDonde = Math.ceil(totalDeProductos / productosPorPagina);
  for (let i = 0; i < hastaDonde; i++) {
    numeros.push(i + 1);
  }
  const paginaEnLaQueEsta = (num) => {
    setPaginaActual(num);
  };
  const paginaAnterior = () => {
    setPaginaActual(paginaActual - 1);
  };
  const paginaSiguiente = () => {
    setPaginaActual(paginaActual + 1);
  };
  return (
    <div className={styles.button}>
      {paginaActual <= 1 ? null : (
        <button onClick={paginaAnterior}>Prev</button>
      )}
      {numeros.map((num) => (
        <button
          className={paginaActual === num && styles.currPage}
          onClick={() => paginaEnLaQueEsta(num)}
          key={num}
        >
          {num}
        </button>
      ))}
      {paginaActual >= hastaDonde ? null : (
        <button onClick={paginaSiguiente}>Next</button>
      )}
    </div>
  );
}

export default Paginacion;
