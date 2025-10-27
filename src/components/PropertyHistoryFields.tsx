export default function PropertyHistoryFields({ register, watch }: any) {
  return (
    <div className="space-y-3">
      <h3 className="font-semibold">Property Details</h3>

      <div>
        <label>Purchase Date</label>
        <input {...register("purchase_date")} type="month" className="input" />
      </div>

      <div>
        <label>Purchase Price</label>
        <input {...register("purchase_price")} type="number" className="input" />
      </div>

      <div>
        <label>Sale Date</label>
        <input {...register("sale_date")} type="month" className="input" />
      </div>

      <div>
        <label>Sale Price</label>
        <input {...register("sale_price")} type="number" className="input" />
      </div>
    </div>
  );
}
