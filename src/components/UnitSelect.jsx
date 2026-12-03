import Select from "react-select";

const options = [
  { value: "metric", label: "Celsius (°C)" },
  { value: "imperial", label: "Fahrenheit (°F)" },
];

function UnitSelect({ unit, onChange }) {
  return (
    <div className="w-40 text-sm">
      <Select
        options={options}
        value={options.find((option) => option.value === unit)}
        isSearchable={false}
        onChange={(option) => onChange(option.value)}
        classNamePrefix="unit-select"
      />
    </div>
  );
}

export default UnitSelect;
