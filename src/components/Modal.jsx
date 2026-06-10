const Modal = ({ open, title, children }) => {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/50" />
      <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-md w-full mx-4 p-6 z-10">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">{title}</h2>
        {children}
      </div>
    </div>
  )
}

export default Modal
