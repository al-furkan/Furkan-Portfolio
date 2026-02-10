export function Card({ children, className = "" }) {
  return (
    <div className={`p-6 rounded-2xl shadow-md bg-white ${className}`}>
      {children}
    </div>
  );
}