import { formatCurrency, formatDate } from "../utils/formatting"
import { calcSubtotal, calcTax, calcTotal, calcLineTotal } from "../utils/calculations"

const printStyles = `
  @page { size: A4; margin: 12mm; }
  @media print {
    body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    .no-print { display: none !important; }
    .print-only { display: block !important; }
    .print-sheet { box-shadow: none !important; border: 1px solid #e2e8f0 !important; border-radius: 0 !important; }
    .wm-text { opacity: 0.06 !important; }
  }
`

const ClassicReceipt = ({ form, items, receiptNo, date, logo }) => {
  const subtotal = calcSubtotal(items)
  const tax = calcTax(subtotal, form.taxRate)
  const total = calcTotal(subtotal, tax)
  const displayDate = date || formatDate()

  return (
    <>
      <style>{printStyles}</style>
      <div className="print-sheet relative bg-white border-2 border-slate-800 p-8 sm:p-12 font-serif overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden px-4">
          <span
            className="wm-text text-[clamp(14px,2.5vw,40px)] font-black text-slate-700 whitespace-nowrap leading-none"
            style={{ opacity: 0.035, transform: "rotate(-30deg)", transformOrigin: "center center" }}
          >
            SlipForge Invoice Demo
          </span>
        </div>
        <div className="border-b-2 border-slate-800 pb-6 mb-6 text-center">
          {logo && (
            <img
              src={logo}
              alt="Business logo"
              className="h-14 w-auto max-w-[140px] mx-auto mb-3 object-contain"
            />
          )}
          <h1 className="text-3xl font-bold text-slate-900 uppercase tracking-widest">
            {form.businessName || "Business Name"}
          </h1>
          <p className="text-sm text-slate-500 uppercase tracking-[0.2em] mt-1">Official Receipt</p>
          {form.address && <p className="text-xs text-slate-400 mt-1">{form.address}</p>}
          <div className="flex justify-center gap-4 mt-1 text-xs text-slate-400">
            {form.phone && <span>{form.phone}</span>}
            {form.email && <span>{form.email}</span>}
            {form.taxId && <span>Tax ID: {form.taxId}</span>}
          </div>
        </div>

        <div className="flex justify-between items-start mb-8 text-sm">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Date</p>
            <p className="text-slate-800">{displayDate}</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Receipt No.</p>
            <p className="text-slate-800 font-mono text-sm">{receiptNo}</p>
          </div>
        </div>

        <div className="mb-8 p-4 border border-slate-300 bg-slate-50">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Bill To</p>
          <p className="text-sm font-medium text-slate-900">{form.clientName || "Client Name"}</p>
          {(form.clientWhatsapp || form.clientEmail) && (
            <div className="mt-2 space-y-0.5 text-xs text-slate-500">
              {form.clientWhatsapp && <p>{form.clientWhatsapp}</p>}
              {form.clientEmail && <p>{form.clientEmail}</p>}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <table className="w-full text-sm mb-6">
            <thead>
              <tr className="border-b-2 border-slate-800">
                <th className="text-left py-2 font-bold text-slate-800 uppercase text-xs tracking-wider">Description</th>
                <th className="text-center py-2 font-bold text-slate-800 uppercase text-xs tracking-wider">Qty</th>
                <th className="text-right py-2 font-bold text-slate-800 uppercase text-xs tracking-wider">Price</th>
                <th className="text-right py-2 font-bold text-slate-800 uppercase text-xs tracking-wider">Amount</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={i} className="border-b border-slate-200">
                  <td className="py-2.5 text-slate-800">{item.description || `Item ${i + 1}`}</td>
                  <td className="py-2.5 text-center text-slate-600">{item.qty}</td>
                  <td className="py-2.5 text-right text-slate-600">{formatCurrency(item.price, form.currency)}</td>
                  <td className="py-2.5 text-right font-medium text-slate-800">
                    {formatCurrency(calcLineTotal(item), form.currency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="border-t-2 border-slate-800 pt-3 ml-auto" style={{ width: "220px" }}>
          <div className="flex justify-between text-sm text-slate-600 py-1">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal, form.currency)}</span>
          </div>
          {Number(form.taxRate) > 0 && (
            <div className="flex justify-between text-sm text-slate-600 py-1">
              <span>Tax ({form.taxRate}%)</span>
              <span>{formatCurrency(tax, form.currency)}</span>
            </div>
          )}
          <div className="flex justify-between text-base font-bold text-slate-900 pt-2 border-t-2 border-slate-800">
            <span>Total</span>
            <span>{formatCurrency(total, form.currency)}</span>
          </div>
        </div>

        <div className="print-only mt-12 pt-4 border-t border-slate-300 text-center text-xs text-slate-400">
          <p>Generated by SlipForge · {receiptNo} · {displayDate}</p>
        </div>
      </div>
    </>
  )
}

export default ClassicReceipt
