const CheckboxInput = ({ label, name, register, errors }) => {
  return (
    <div className="form-group checkbox-group">
      <input
        type="checkbox"
        {...register(name, { required: "You must accept terms" })}
      />
      <label>{label}</label>
      {errors[name] && (
        <p className="error-message">{errors[name].message}</p>
      )}
    </div>
  );
};

export default CheckboxInput;