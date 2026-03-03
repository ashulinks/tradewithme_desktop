import { useState } from "react";
import styles from "../styles/Form.module.css";

export default function SubmissionForm() {
  const [formData, setFormData] = useState({
    free_text: "",
    choice_radio: "",
    choice_dropdown: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Submitting...");

    try {
      const res = await fetch("https://form-api.ashulinks.workers.dev", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

 // Check if response is JSON
      const contentType = res.headers.get("content-type") || "";
      let data;
      if (contentType.includes("application/json")) {
        data = await res.json();
      } else {
        const text = await res.text();
        throw new Error(`Unexpected response: ${text}`);
      }

if (!res.ok || !data.success) {
        throw new Error(data.message || "Submission failed");
      }

      setStatus("Submitted successfully ✅");
      setFormData({ free_text: "", choice_radio: "", choice_dropdown: "" });

    } catch (err) {
      console.error(err);
      setStatus(`Error submitting form ❌: ${err.message}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
    
    {/* Text Input */}
    <div className={styles.formGroup}>
    <label className={styles.label}>Enter Name</label>
      <input
        type="text"
        name="free_text"
        placeholder="Your name"
        value={formData.free_text}
        onChange={handleChange}
        required
      />
    </div>

     {/* Radio Buttons */}
    <fieldset className={`${styles.formGroup} ${styles.fieldsetReset}`}>
        <legend className={styles.legend}>Trading Timeframe</legend>
      
        <label className={styles.radio}>
        <input
            type="radio"
            name="choice_radio"
            value="Weekly"
            checked={formData.choice_radio === "Weekly"}
            onChange={handleChange}
        />
        Weekly
        </label>
      
        <label className={styles.radio}>
        <input
            type="radio"
            name="choice_radio"
            value="Daily"
            checked={formData.choice_radio === "Daily"}
            onChange={handleChange}
        />
        Daily
        </label>

        <label className={styles.radio}>
        <input
            type="radio"
            name="choice_radio"
            value="4hrly"
            checked={formData.choice_radio === "4hrly"}
            onChange={handleChange}
        />
        4hrly
        </label>

    </fieldset>

    {/* Dropdown */}
    <div className={styles.formGroup}>
        <label className={styles.label}>Select market</label>
        <select
          name="choice_dropdown"
          value={formData.choice_dropdown}
          onChange={handleChange}
          required
        >
          <option value="">Select</option>
          <option value="BTC">BTC</option>
          <option value="ETH">ETH</option>
          <option value="XRP">XRP</option>
        </select>
      </div>

    {/* Submit Button */}
      <button type="submit" className={styles.submitBtn}>Submit</button>
    
    {/* Status Message */}
      {status && <p className={styles.status}>{status}</p>}

    </form>
  );
}
