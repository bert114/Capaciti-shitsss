
const getErrorMessage = (error) =>
  error.response?.data?.message || error.message || "An error occurred";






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
