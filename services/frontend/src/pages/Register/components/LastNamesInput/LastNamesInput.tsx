interface LastNamesInputProps {
  error: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  onBlur: React.FocusEventHandler<HTMLInputElement>;
}

const LastNamesInput = ({ error, onChange, onBlur }: LastNamesInputProps) => (
  <div className="space-y-2">
    <label htmlFor="lastNames" className="text-sm font-medium text-slate-700">
      Last names
    </label>
    <input
      type="text"
      id="lastNames"
      name="lastNames"
      onChange={onChange}
      onBlur={onBlur}
      className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200 ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-200' : 'border-slate-200'}`}
    />
    {error ? <p className="text-xs text-red-600">{error}</p> : null}
  </div>
);

export default LastNamesInput;
