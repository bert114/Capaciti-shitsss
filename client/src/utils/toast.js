import { useUi } from "../store/uiStore";
import { dispatchModalTrigger } from "./dashboard";

function displayErrorToast({ message }) {
  const toast = useUi.getState().showToast;

  toast(message, "error", 5000);
}

function displaySuccessToast({ message, type }) {
  const toast = useUi.getState().showToast;

  if (type === "modal") {
    dispatchModalTrigger("close");
  }

  toast(message);
}

export { displaySuccessToast, displayErrorToast };
