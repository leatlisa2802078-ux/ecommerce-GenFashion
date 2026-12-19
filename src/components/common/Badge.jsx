export default function Badge({ children, variant = 'dark' }) {
  const styles = {
    dark: 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900',
    sale: 'bg-rose-600 text-white',
    new: 'bg-emerald-600 text-white',
    flash: 'bg-amber-500 text-neutral-950',
  };
  return (
    <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded ${styles[variant]}`}>
      {children}
    </span>
  );
}