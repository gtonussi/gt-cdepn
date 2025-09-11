import { useId } from "react";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
}

export const Select: React.FC<SelectProps> = ({
  label,
  options,
  className = "",
  id: providedId,
  ...props
}) => {
  const generatedId = useId();
  const selectId = providedId || generatedId;

  return (
    <div className="space-y-1">
      {label && (
        <label
          htmlFor={selectId}
          className="block text-sm font-medium text-gray-700"
        >
          {label}
        </label>
      )}
      <select
        id={selectId}
        name={selectId}
        className={`
          w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm 
          bg-white focus:outline-none focus:ring-blue-500 focus:border-blue-500
          ${className}
        `}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};
