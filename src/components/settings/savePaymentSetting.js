// A failed PATCH may have reached the server. Reload before allowing another change.
export async function savePaymentSetting(api, id, value, reload) {
  try {
    const response = await api.updateSwitch(id, value);
    if (response?.status === "success" && response.data?._id === id && response.data?.value === value) {
      return true;
    }
  } catch {
    // The refreshed dashboard state is authoritative even after a lost response.
  }
  await reload();
  return false;
}
