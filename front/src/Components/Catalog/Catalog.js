import { useEffect } from "react"
import "./Catalog.css"
import { fetchProducts } from "../../Features/ProductSlice"
import { useDispatch, useSelector } from "react-redux"

export default function Catalog() {
  const dispatch = useDispatch()
  const { products, loading, error } = useSelector((state) => state.products)

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  if (error) return <p>Не удалось загрузить каталог</p>
  if (!loading && products.length === 0) return <p>Товаров пока нет</p>

  return (
    <div className="products-list">
      {products.map((elem) => (
        <div className="card" key={elem._id}>
          {elem.images.length > 0 && (
            <img src={`${process.env.REACT_APP_SERVER}/${elem.images[0].replace("./", "")}`} alt={elem.name} />
          )}
          <p className="title">{elem.name}</p>
          <p className="description">{elem.description}</p>
          <div className="prices">
            <b>{elem.price.toLocaleString('ru-RU')} ₽</b>
          </div>
        </div>
      ))}
    </div>
  )
}
