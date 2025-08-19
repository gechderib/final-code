export async function fetchOrders() {
  const res = await fetch("");
  if (!res.ok) throw new Error("Failed to fetch orders");
  return res.json();
}
