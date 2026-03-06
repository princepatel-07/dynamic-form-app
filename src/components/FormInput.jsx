const FormInput = ({
  label,
  name,
  type = "text",
  register,
  errors,
  validation,
}) => {
  return (
    <div className="form-group">
      <label>{label}</label>
      <input
        type={type}
        {...register(name, validation)}
        className={errors[name] ? "error-input" : ""}
      />
      {errors[name] && (
        <p className="error-message">{errors[name].message}</p>
      )}
    </div>
  );
};

export default FormInput;