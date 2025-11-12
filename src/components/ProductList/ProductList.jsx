import styles from "./ProductList.module.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getproduct } from "../../redux/productsSlice";
import ProductItem from "../ProductItem/ProductItem";
import Paginacion from "../Paginacion/Paginacion";

function ProductList() {
  const products = useSelector((state) => state.products);
  const productosPorPagina = 8;
  const [paginaActual, setPaginaActual] = useState(1);
  const totalDeProductos = products.length;
  const final = paginaActual * productosPorPagina;
  const inicio = final - productosPorPagina;

  const dispatch = useDispatch();

  useEffect(() => {
    axios
      .get("http://localhost:3001/api/products")
      .then((res) => dispatch(getproduct(res.data)))
      .catch((err) => console.error(err));
  }, [dispatch]);

  return (
    <div>
      <div className={styles.container}>
        {products.slice(inicio, final).map((product) => (
          <ProductItem
            key={product._id}
            id={product._id}
            image={product.image}
            title={product.title}
            price={product.price}
          />
        ))}
      </div>
      <div className={styles.paginado}>
        <Paginacion
          productosPorPagina={productosPorPagina}
          paginaActual={paginaActual}
          setPaginaActual={setPaginaActual}
          totalDeProductos={totalDeProductos}
        />
      </div>
    </div>
  );
}

export default ProductList;
