const BookingTable = () => {
  const bookings = [
    { id: '#1024', service: 'Web Consulting', date: 'Oct 24, 2023', status: 'Confirmed' },
    { id: '#1025', service: 'Design Review', date: 'Oct 26, 2023', status: 'Pending' },
  ];

  return (
    <table className="w-full text-left">
      <thead className="bg-slate-50 text-slate-500 text-sm uppercase">
        <tr>
          <th className="px-6 py-4 font-semibold">Booking ID</th>
          <th className="px-6 py-4 font-semibold">Service</th>
          <th className="px-6 py-4 font-semibold">Date</th>
          <th className="px-6 py-4 font-semibold">Status</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {bookings.map((item) => (
          <tr key={item.id} className="hover:bg-slate-50 transition">
            <td className="px-6 py-4 font-medium text-slate-700">{item.id}</td>
            <td className="px-6 py-4 text-slate-600">{item.service}</td>
            <td className="px-6 py-4 text-slate-600">{item.date}</td>
            <td className="px-6 py-4">
              <span className={`px-2 py-1 rounded-md text-xs font-bold ${
                item.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
              }`}>
                {item.status}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
export default BookingTable;