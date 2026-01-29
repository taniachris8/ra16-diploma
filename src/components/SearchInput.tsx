import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import type { RootState } from "../state/store";
import { setSearchTerm, startSearch } from "../state/reducers/itemsSlice";

export function SearchInput() {
  const [warningMessage, setWarningMessage] = useState("");

  const dispatch = useDispatch();
  const searchTerm = useSelector((state: RootState) => state.items.searchTerm);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      dispatch(startSearch());
    } else {
      setWarningMessage("Ваш запрос должен содержать хотя бы 1 символ");
    }
  };

  return (
    <>
      <form className="catalog-search-form form-inline" onSubmit={handleSubmit}>
        <input
          type="text"
          name="itemSearch"
          className="form-control"
          placeholder="Поиск"
          value={searchTerm}
          onChange={(e) => dispatch(setSearchTerm(e.target.value))}
          onFocus={() => setWarningMessage("")}
        />
      </form>
      <p className="warning-message">{warningMessage}</p>
    </>
  );
}
