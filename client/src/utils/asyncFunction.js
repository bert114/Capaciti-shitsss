// Reusable helper to extract error messages safely
const getErrorMessage = (error) =>
  error.response?.data?.message || error.message || "An error occurred";

/**
 * Higher-order helper to handle common async loading, error catching, and state setting.
 * @param {Function} set - The Zustand set function
 * @param {Function} apiCallback - The actual API request logic to run
 */
const handleAsyncAction = async (set, apiCallback) => {
  set({ isLoading: true, error: null });
  try {
    const data = await apiCallback();

    console.log(data);
  } catch (error) {
    console.log(error.response);
    set({ error: getErrorMessage(error) });
  } finally {
    set({ isLoading: false });
  }
};

export default handleAsyncAction;
