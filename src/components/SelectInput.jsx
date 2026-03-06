const SelectInput = ({ label, name, register, errors, options }) => {
  return (
    <div className="form-group">
      <label>{label}</label>
      <select {...register(name, { required: "Please select a country" })}>
        <option value="">Select...</option>
        {options.map((option, index) => (
          <option key={index} value={option}>
            {option}
          </option>
        ))}
      </select>
      {errors[name] && (
        <p className="error-message">{errors[name].message}</p>
      )}
    </div>
  );
};

export default SelectInput;