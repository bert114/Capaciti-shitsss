import { useState, useCallback, useEffect } from "react";

export function useModal(initialModal = null) {
  const [activeModal, setActiveModal] = useState(initialModal);

  // Opens a modal by its string identifier (e.g., "interaction", "energy")
  const openModal = useCallback((modalName) => {
    setActiveModal(modalName);
  }, []);

  // Closes whichever modal is currently active
  const closeModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  // Switches directly from one modal to another, or closes if passing null
  const toggleModal = useCallback((modalName) => {
    setActiveModal((prev) => (prev === modalName ? null : modalName));
  }, []);

  // Helper check to quickly test if a specific modal is currently open
  const isOpen = useCallback(
    (modalName) => activeModal === modalName,
    [activeModal],
  );

  useEffect(() => {
    if (activeModal) {
      // Modal is open -> hide scrollbars
      document.body.style.overflow = "hidden";
    } else {
      // Modal is closed -> restore body overflow to initial
      document.body.style.overflow = "initial";
    }

    // Cleanup effect: Ensures overflow is reset if the component unmounts
    return () => {
      document.body.style.overflow = "initial";
    };
  }, [activeModal]);

  return {
    activeModal, // Current string name (e.g., "interaction") or null
    openModal, // Function: (modalName) => void
    closeModal, // Function: () => void
    toggleModal, // Function: (modalName) => void
    isOpen, // Function: (modalName) => boolean
  };
}
