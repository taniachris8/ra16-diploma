import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../state/store";
import { clearCart, removeFromCart } from "../state/reducers/cartSlice";
import { useState } from "react";
import { postOrder } from "../api/itemsAPI";
import { Preloader } from "../components/Preloader";
import { getErrorMessage } from "../utils/getErrorMessage";
import {
  isPhoneValid,
  isAddressValid,
} from "../utils/validateOrderFormDetails";

export function CartPage() {
  const cart = useSelector((state: RootState) => state.cart.data);
  const dispatch = useDispatch();

  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [invalidPhoneWarning, setInvalidPhoneWarning] = useState("");
  const [invalidAddressWarning, setInvalidAddressWarning] = useState("");
  const [error, setError] = useState("");

  const calculateTotalPrice = () => {
    return cart.reduce((acc, item) => acc + item.price * item.count, 0);
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isPhoneValid(phone)) {
      setInvalidPhoneWarning(
        "Введите корректный номер телефона в формате +79000000000",
      );
      return;
    }

    if (!isAddressValid(address)) {
      setInvalidAddressWarning(
        "Введите корректный адрес, в фоматe: Город, Улица, Номер дома, Квартира",
      );
      return;
    }

    const owner = {
      phone: phone.trim(),
      address: address.trim(),
    };
    const items = cart.map((item) => ({
      id: item.id,
      price: item.price,
      count: item.count,
    }));

    try {
      setLoading(true);
      await postOrder(owner, items);

      setMessage("Ваш заказ успешно оформлен!");
      dispatch(clearCart());
      setPhone("");
      setAddress("");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="cart">
        <h2 className="text-center">Корзина</h2>
        {cart.length === 0 && !message ? (
          <p>На данный момент в корзине нет товаров</p>
        ) : message ? (
          <p className="success-message">{message}</p>
        ) : (
          <table className="table table-bordered">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Название</th>
                <th scope="col">Размер</th>
                <th scope="col">Кол-во</th>
                <th scope="col">Стоимость</th>
                <th scope="col">Итого</th>
                <th scope="col">Действия</th>
              </tr>
            </thead>
            <tbody>
              {cart.length !== 0 &&
                cart.map((item, index) => (
                  <tr key={item.id}>
                    <td scope="row">{index + 1}</td>
                    <td>
                      <a href="/products/1.html">{item.title}</a>
                    </td>
                    <td>{item.selectedSize}</td>
                    <td>{item.count}</td>
                    <td>{item.price} руб.</td>
                    <td>{item.price * item.count} руб.</td>
                    <td>
                      <button
                        onClick={() => dispatch(removeFromCart(item))}
                        className="btn btn-outline-danger btn-sm">
                        Удалить
                      </button>
                    </td>
                  </tr>
                ))}

              <tr>
                <td colSpan={5} className="text-right">
                  Общая стоимость
                </td>
                <td>{calculateTotalPrice()} руб.</td>
              </tr>
            </tbody>
          </table>
        )}
      </section>
      {cart.length > 0 && !message && (
        <section className="order">
          <h2 className="text-center">Оформить заказ</h2>
          {loading && <Preloader />}
          <div className="card" style={{ maxWidth: "30rem", margin: "0 auto" }}>
            <form className="card-body" onSubmit={handleSubmitOrder}>
              <div className="form-group">
                <label htmlFor="phone">Телефон</label>
                <input
                  type="tel"
                  className="form-control"
                  id="phone"
                  placeholder="Ваш телефон"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  onFocus={() => {
                    setInvalidPhoneWarning("");
                    setError("");
                  }}
                />
                {invalidPhoneWarning && (
                  <p className="warning-message">{invalidPhoneWarning}</p>
                )}
              </div>
              <div className="form-group">
                <label htmlFor="address">Адрес доставки</label>
                <input
                  type="text"
                  className="form-control"
                  id="address"
                  placeholder="Адрес доставки"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                  onFocus={() => {
                    setInvalidAddressWarning("");
                    setError("");
                  }}
                />
                {invalidAddressWarning && (
                  <p className="warning-message">{invalidAddressWarning}</p>
                )}
              </div>
              <div className="form-group form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id="agreement"
                  required
                />
                <label className="form-check-label" htmlFor="agreement">
                  Согласен с правилами доставки
                </label>
              </div>
              <button type="submit" className="btn btn-outline-secondary">
                Оформить
              </button>
              {error && <p className="error-message">{error}</p>}
            </form>
          </div>
        </section>
      )}
    </>
  );
}
