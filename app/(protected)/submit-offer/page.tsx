"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { offerCreateSchema, type OfferCreateInput } from "@/types/schemas";

export default function SubmitOfferPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<OfferCreateInput>({
    resolver: zodResolver(offerCreateSchema),
    defaultValues: {
      status: "pending",
      offer_date: new Date().toISOString().slice(0,10),
    } as any,
  });

  const onSubmit = async (data: OfferCreateInput) => {
    const res = await fetch("/api/offers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      window.location.href = "/dashboard";
    } else {
      const msg = await res.text();
      alert(msg);
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold mb-4">Submit Offer</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label>Address</label>
          <input {...register("address")} placeholder="123 Main St" />
          {errors.address && <p className="text-red-600 text-sm">{errors.address.message as any}</p>}
        </div>
        <div>
          <label>ZIP Code</label>
          <input {...register("zip_code")} placeholder="94103" />
          {errors.zip_code && <p className="text-red-600 text-sm">{errors.zip_code.message as any}</p>}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label>List Price</label>
            <input type="number" step="0.01" {...register("list_price", { valueAsNumber: true })} />
            {errors.list_price && <p className="text-red-600 text-sm">{errors.list_price.message as any}</p>}
          </div>
          <div>
            <label>Offer Price</label>
            <input type="number" step="0.01" {...register("offer_price", { valueAsNumber: true })} />
            {errors.offer_price && <p className="text-red-600 text-sm">{errors.offer_price.message as any}</p>}
          </div>
          <div>
            <label>Offer Date</label>
            <input type="date" {...register("offer_date")} />
            {errors.offer_date && <p className="text-red-600 text-sm">{errors.offer_date.message as any}</p>}
          </div>
        </div>
        <div>
          <label>Status</label>
          <select {...register("status")}>
            <option value="pending">Pending</option>
            <option value="accepted">Accepted</option>
            <option value="rejected">Rejected</option>
            <option value="countered">Countered</option>
          </select>
          {errors.status && <p className="text-red-600 text-sm">{errors.status.message as any}</p>}
        </div>
        <div>
          <label>Notes / contingencies (optional)</label>
          <textarea rows={4} {...register("notes")} />
          {errors.notes && <p className="text-red-600 text-sm">{errors.notes.message as any}</p>}
        </div>
        <div className="flex items-center gap-3">
          <button disabled={isSubmitting} className="bg-black text-white rounded px-4 py-2">
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>
          <a href="/dashboard" className="border rounded px-4 py-2">Cancel</a>
        </div>
      </form>
    </div>
  );
}
