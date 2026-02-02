import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { fetchItemDetails } from "../api/itemsAPI";
import type { ItemDetailsType } from "../types";
import { addToCart } from "../state/reducers/cartSlice";
import Overlay from "react-bootstrap/Overlay";
import Tooltip from "react-bootstrap/Tooltip";
import { getErrorMessage } from "../utils/getErrorMessage";
import { Preloader } from "../components/Preloader";

export function ItemPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const target = useRef(null);

  const [itemDetails, setItemDetails] = useState<ItemDetailsType | null>(null);
  const [loader, setLoader] = useState(false);
  const [selectedSize, setSelectedSize] = useState("");
  const [count, setCount] = useState(1);
  const [showTooltip, setShowTooltip] = useState(false);
  const [error, setError] = useState("");

  const displayDetail = (detail: string | number) => {
    return detail ? detail : "";
  };

  const handleSelectSize = (size: string) => {
    setSelectedSize(size);
    setShowTooltip(false);
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      setShowTooltip(true);
      return;
    }
    if (!itemDetails) return;
    dispatch(addToCart({ ...itemDetails, selectedSize, count }));
    navigate("/cart");
  };

  const increment = () => {
    if (count < 10) {
      setCount(count + 1);
    }
    return;
  };

  const decrement = () => {
    if (count > 1) {
      setCount(count - 1);
    }
    return;
  };

  useEffect(() => {
    if (!id) return;
    const loadItem = async () => {
      if (!id) return;
      try {
        setLoader(true);
        const itemDetails = await fetchItemDetails(id);
        if (!itemDetails) return;
        setItemDetails(itemDetails);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoader(false);
      }
    };
    loadItem();
  }, [id]);

  return (
    <>
      {loader && <Preloader />}
      {error && <p className="error-message">{error}</p>}
      {itemDetails && !error && (
        <section className="catalog-item">
          <h2 className="text-center">{itemDetails.title}</h2>
          <div className="row">
            <div className="col-5">
              <img
                src={itemDetails.images[0]}
                className="img-fluid"
                alt="Item Image"
              />
            </div>
            <div className="col-7">
              <table className="table table-bordered">
                <tbody>
                  <tr>
                    <td>Артикул</td>
                    <td>{displayDetail(itemDetails.sku)}</td>
                  </tr>
                  <tr>
                    <td>Производитель</td>
                    <td>{displayDetail(itemDetails.manufacturer)}</td>
                  </tr>
                  <tr>
                    <td>Цвет</td>
                    <td>{displayDetail(itemDetails.color)}</td>
                  </tr>
                  <tr>
                    <td>Материалы</td>
                    <td>{displayDetail(itemDetails.material)}</td>
                  </tr>
                  <tr>
                    <td>Сезон</td>
                    <td>{displayDetail(itemDetails.season)}</td>
                  </tr>
                  <tr>
                    <td>Повод</td>
                    <td>{displayDetail(itemDetails.reason)}</td>
                  </tr>
                </tbody>
              </table>
              {itemDetails.sizes.every((size) => !size.available) ? (
                <p className="warning-message">
                  К сожалению, данный товар распродан.
                </p>
              ) : (
                <>
                  <div className="text-center">
                    <p>
                      Размеры в наличии:
                      {itemDetails.sizes.map((size, i) =>
                        size.available ? (
                          <span
                            key={i}
                            onClick={() => handleSelectSize(size.size)}
                            className={
                              selectedSize === size.size
                                ? "catalog-item-size selected"
                                : "catalog-item-size"
                            }>
                            {size.size}
                          </span>
                        ) : null,
                      )}
                    </p>

                    <p>
                      Количество:
                      <span className="btn-group btn-group-sm pl-2">
                        <button
                          onClick={decrement}
                          className="btn btn-secondary">
                          -
                        </button>
                        <span className="btn btn-outline-primary">{count}</span>
                        <button
                          onClick={increment}
                          className="btn btn-secondary">
                          +
                        </button>
                      </span>
                    </p>
                  </div>
                  <button
                    onClick={handleAddToCart}
                    ref={target}
                    className="btn btn-danger btn-block btn-lg">
                    В корзину
                  </button>
                  <Overlay
                    target={target.current}
                    show={showTooltip}
                    placement="right">
                    {(props) => (
                      <Tooltip id="overlay-example" {...props}>
                        Выберите размер
                      </Tooltip>
                    )}
                  </Overlay>
                </>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
