export default function NewRequestPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold mb-2">New Ad Request</h1>
      <p className="text-slate-600 mb-6">Submit the details for your listing ad.</p>
      <form className="space-y-4">
        <input className="w-full border rounded-md px-3 py-2" placeholder="Listing Address" />
        <input className="w-full border rounded-md px-3 py-2" placeholder="Ad Budget" />
        <input className="w-full border rounded-md px-3 py-2" placeholder="Location Targeting" />
        <select className="w-full border rounded-md px-3 py-2">
          <option>Photo</option>
          <option>Video</option>
        </select>
        <input className="w-full border rounded-md px-3 py-2" placeholder="REALTOR.ca Listing URL" />
        <input className="w-full border rounded-md px-3 py-2" placeholder="REALTOR.ca Report Stat Link" />
        <textarea className="w-full border rounded-md px-3 py-2" placeholder="Comments / extra info" />
        <button className="bg-[#1d508e] text-white px-4 py-2 rounded-md">Submit</button>
      </form>
    </div>
  );
}
