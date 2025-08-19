export default function CreateOrder() {
  //Create Order Page (To be implemented)

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Create New Order</h1>
      <input className="input" placeholder="Customer" onChange={e => setForm({ ...form, customer: e.target.value })} />
      {errors.customer && <p className="text-red-500">{errors.customer}</p>}
      <input className="input mt-2" placeholder="Items" onChange={e => setForm({ ...form, items: e.target.value })} />
      {errors.items && <p className="text-red-500">{errors.items}</p>}
      <input className="input mt-2" placeholder="Total" onChange={e => setForm({ ...form, total: e.target.value })} />
      {errors.total && <p className="text-red-500">{errors.total}</p>}
      <button className="btn mt-4" onClick={handleSubmit}>Submit</button>
    </div>
  );
}