import { useUi } from "../store/uiStore";

function setLoading(bool = true) {
  const changeLoading = useUi.getState().setLoading;

  changeLoading(bool);
}

export { setLoading };
