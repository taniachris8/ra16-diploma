import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchItemDetails } from "../api/itemsAPI";
import type { ItemDetailsType } from "../itemsTypes";
import { Preloader } from "../components/Preloader";

export function ItemPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [itemDetails, setItemDetails] = useState<ItemDetailsType | null>(null);
  const [loader, setLoader] = useState(false);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  const displayDetail = (detail: string | number) => {
    return detail ? detail : "";
  };

  const handleSelectSize = (size: string) => {
    setSelectedSize(size);
  };

  const handleClick = () => {
    navigate("/cart");
  };

  const increment = () => {
    if (quantity < 10) {
      setQuantity(quantity + 1);
    }
    return;
  };

  const decrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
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
      } catch (err: unknown) {
        if (err instanceof Error) {
          //  setError(err.message);
          console.log(err.message);
        } else {
          console.log("Unknown error");
          //  setError("Unknown error");
        }
      } finally {
        setLoader(false);
      }
    };
    loadItem();
  }, [id]);

  return (
    <>
      {loader && <Preloader />}
      {itemDetails && (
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
                        <span className="btn btn-outline-primary">
                          {quantity}
                        </span>
                        <button
                          onClick={increment}
                          className="btn btn-secondary">
                          +
                        </button>
                      </span>
                    </p>
                  </div>
                  <button
                    onClick={handleClick}
                    disabled={!selectedSize}
                    className="btn btn-danger btn-block btn-lg">
                    В корзину
                  </button>
                </>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
