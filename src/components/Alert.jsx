function Alert({ message }) {
  if (!message) return null;

  return (
    <div className="bg-red-500/80 text-white px-4 py-2 rounded-lg text-sm">
      {message}
    </div>
  );
}

export default Alert;