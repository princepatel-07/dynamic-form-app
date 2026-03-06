import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { useState } from "react";

const countries = {
  India: ["Gujarat", "Maharashtra", "Rajasthan"],
  USA: ["California", "Texas", "Florida"],
  Canada: ["Ontario", "Quebec", "Alberta"],
};

const skillsList = ["React", "Node", "MongoDB", "UI/UX", "JavaScript"];

const DynamicForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const [preview, setPreview] = useState(null);
  const selectedCountry = watch("country");

  const onSubmit = (data) => {
    console.log("Form Submitted Data:", data);
    alert("Form Submitted Successfully 🚀");
    reset();
    setPreview(null);
  };

  return (
    <motion.div
      className="form-container"
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2 className="form-title"> Registration Form ...</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Row 1: Full Name & Email */}
        <div className="form-row">
          <div className="form-group">
            <label>Full Name</label>
            <input {...register("fullName", { required: "Required" })} />
            <p className="error">{errors.fullName?.message}</p>
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              {...register("email", {
                required: "Required",
                pattern: { value: /^\S+@\S+$/i, message: "Invalid Email" },
              })}
            />
            <p className="error">{errors.email?.message}</p>
          </div>
        </div>

        {/* Row 2: Phone & Gender */}
        <div className="form-row">
          <div className="form-group">
            <label>Phone</label>
            <input
              type="tel"
              {...register("phone", {
                required: "Required",
                minLength: { value: 10, message: "Min 10 digits" },
              })}
            />
            <p className="error">{errors.phone?.message}</p>
          </div>

          <div className="form-group">
            <label>Gender</label>
            <div className="radio-group">
              <label>
                <input
                  type="radio"
                  value="Male"
                  {...register("gender", { required: "Required" })}
                />
                Male
              </label>
              <label>
                <input type="radio" value="Female" {...register("gender")} />
                Female
              </label>
            </div>
            <p className="error">{errors.gender?.message}</p>
          </div>
        </div>

        {/* Row 3: Password & Confirm Password */}
        <div className="form-row">
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              {...register("password", {
                required: "Required",
                minLength: { value: 6, message: "Min 6 characters" },
              })}
            />
            <p className="error">{errors.password?.message}</p>
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              {...register("confirmPassword", {
                validate: (value) =>
                  value === watch("password") || "Passwords not match",
              })}
            />
            <p className="error">{errors.confirmPassword?.message}</p>
          </div>
        </div>

        {/* Row 4: DOB & Country */}
        <div className="form-row">
          <div className="form-group">
            <label>Date of Birth</label>
            <input type="date" {...register("dob", { required: "Required" })} />
            <p className="error">{errors.dob?.message}</p>
          </div>

          <div className="form-group">
            <label>Country</label>
            <select {...register("country", { required: "Required" })}>
              <option value="">Select</option>
              {Object.keys(countries).map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <p className="error">{errors.country?.message}</p>
          </div>
        </div>

        {/* Row 5: State (dynamic) */}
        {selectedCountry && (
          <div className="form-row">
            <div className="form-group">
              <label>State</label>
              <select {...register("state", { required: "Required" })}>
                <option value="">Select</option>
                {countries[selectedCountry].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              <p className="error">{errors.state?.message}</p>
            </div>
          </div>
        )}

        {/* Row 6: Skills (full row) */}
        <div className="form-row full-width">
          <label>Skills</label>
          <div className="checkbox-group">
            {skillsList.map((skill) => (
              <label key={skill}>
                <input type="checkbox" value={skill} {...register("skills")} />
                {skill}
              </label>
            ))}
          </div>
        </div>

        {/* Row 7: Profile Image */}
        <div className="form-row full-width">
          <label>Profile Image</label>
          <input
            type="file"
            accept="image/*"
            {...register("image")}
            onChange={(e) =>
              setPreview(URL.createObjectURL(e.target.files[0]))
            }
          />
          {preview && <img src={preview} alt="preview" className="preview-img" />}
        </div>

        {/* Row 8: Address */}
        <div className="form-row full-width">
          <label>Address</label>
          <textarea rows="2" {...register("address")} />
        </div>

        {/* Row 9: Bio */}
        <div className="form-row full-width">
          <label>Short Bio</label>
          <textarea rows="2" {...register("bio")} />
        </div>

        <div className="form-row full-width">
          <button className="submit-btn">Submit</button>
        </div>
      </form>
    </motion.div>
  );
};

export default DynamicForm;