export default function AdditionalInfoFields({ register }: any) {
  return (
    <div className="space-y-3">
      <h3 className="font-semibold">Additional Information</h3>
      <div className="flex items-center gap-2">
        <input type="checkbox" {...register("australian_resident")} />
        <label>Australian Resident</label>
      </div>

      <div className="flex items-center gap-2">
        <input type="checkbox" {...register("other_property_owned")} />
        <label>Owns Other Property</label>
      </div>
    </div>
  );
}
