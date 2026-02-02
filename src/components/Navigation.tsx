import { useState, useRef, useEffect } from "react";
import { NavLink, useNavigate } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../state/store";
import {
  clearSearch,
  setSearchTerm,
  startSearch,
} from "../state/reducers/itemsSlice";

export function Navigation() {
  const [searchForm, setSearchForm] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchTerm = useSelector((state: RootState) => state.items.searchTerm);
  const cart = useSelector((state: RootState) => state.cart.data);
  const count = cart.reduce((acc, item) => acc + item.count, 0);

  const handleSearchIconToggle = () => {
    setSearchForm((prev) => !prev);
  };

  const handleSubmitSearchForm = (e: React.FormEvent) => {
    e.preventDefault();

    if (searchTerm.trim()) {
      navigate("/items");
      dispatch(startSearch());
    } else {
      handleSearchIconToggle();
      dispatch(clearSearch());
    }
  };

  useEffect(() => {
    if (searchForm) {
      inputRef.current?.focus();
    }
  }, [searchForm]);

  return (
    <>
      <header className="container">
        <div className="row">
          <div className="col">
            <nav className="navbar navbar-expand-sm navbar-light bg-light">
              <NavLink className="navbar-brand" to="/">
                <img src="./img/header-logo.png" alt="Bosa Noga" />
              </NavLink>
              <div className="collapse navbar-collapse" id="navbarMain">
                <ul className="navbar-nav mr-auto">
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/">
                      Главная
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/items">
                      Каталог
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/about">
                      О магазине
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/contacts">
                      Контакты
                    </NavLink>
                  </li>
                </ul>
                <div>
                  <div className="header-controls-pics">
                    <div
                      data-id="search-expander"
                      className="header-controls-pic header-controls-search"
                      onClick={handleSearchIconToggle}></div>
                    <NavLink to="/cart" className="link">
                      <div className="header-controls-pic header-controls-cart">
                        {count > 0 && (
                          <div className="header-controls-cart-full">
                            {count}
                          </div>
                        )}
                        <div className="header-controls-cart-menu"></div>
                      </div>
                    </NavLink>
                  </div>
                  {searchForm && (
                    <form
                      data-id="search-form"
                      className="header-controls-search-form form-inline"
                      onSubmit={handleSubmitSearchForm}>
                      <input
                        ref={inputRef}
                        className="form-control"
                        placeholder="Поиск"
                        value={searchTerm}
                        onChange={(e) =>
                          dispatch(setSearchTerm(e.target.value))
                        }
                      />
                    </form>
                  )}
                </div>
              </div>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
