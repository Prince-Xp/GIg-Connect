import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// --- DATA: Indian States and Major Cities ---
const locationData = {
  "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Kurnool"],
  "Arunachal Pradesh": ["Itanagar", "Tawang", "Pasighat", "Ziro"],
  "Assam": ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Tezpur"],
  "Bihar": ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Purnia"],
  "Chhattisgarh": ["Raipur", "Bhilai", "Bilaspur", "Korba"],
  "Goa": ["Panaji", "Margao", "Vasco da Gama", "Mapusa"],
  "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar"],
  "Haryana": ["Gurugram", "Faridabad", "Panipat", "Ambala", "Karnal"],
  "Himachal Pradesh": ["Shimla", "Manali", "Dharamshala", "Solan"],
  "Jharkhand": ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro"],
  "Karnataka": ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi", "Belagavi"],
  "Kerala": ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur", "Kollam"],
  "Madhya Pradesh": ["Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain"],
  "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad", "Thane"],
  "Manipur": ["Imphal", "Churachandpur", "Thoubal"],
  "Meghalaya": ["Shillong", "Tura", "Jowai"],
  "Mizoram": ["Aizawl", "Lunglei", "Champhai"],
  "Nagaland": ["Kohima", "Dimapur", "Mokokchung"],
  "Odisha": ["Bhubaneswar", "Cuttack", "Rourkela", "Berhampur", "Sambalpur"],
  "Punjab": ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda"],
  "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Ajmer"],
  "Sikkim": ["Gangtok", "Namchi", "Geyzing"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem"],
  "Telangana": ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar"],
  "Tripura": ["Agartala", "Udaipur", "Dharmanagar"],
  "Uttar Pradesh": ["Lucknow", "Kanpur", "Ghaziabad", "Agra", "Varanasi", "Noida"],
  "Uttarakhand": ["Dehradun", "Haridwar", "Roorkee", "Haldwani"],
  "West Bengal": ["Kolkata", "Howrah", "Durgapur", "Asansol", "Siliguri"],
  "Delhi": ["New Delhi", "North Delhi", "South Delhi", "East Delhi", "West Delhi"],
  "Jammu and Kashmir": ["Srinagar", "Jammu", "Anantnag", "Baramulla"],
  "Ladakh": ["Leh", "Kargil"]
};

const PostJob = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    budget: "",
    addressLine1: "", 
    addressLine2: "", 
    landmark: "",     
    state: "",
    city: ""
  });

  const categories = ["Plumber", "Carpenter", "Electrician", "Cleaner", "Driver", "Painter", "Tech Support", "General Helper", "Mason", "Gardener"];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleStateChange = (e) => {
    setFormData({ 
        ...formData, 
        state: e.target.value, 
        city: "" 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const userId = localStorage.getItem('userId');
    if (!userId) {
        alert("Please login first.");
        setIsLoading(false);
        return;
    }

    const landmarkText = formData.landmark ? `, ${formData.landmark}` : "";
    const fullLocation = `${formData.addressLine1}, ${formData.addressLine2}${landmarkText}, ${formData.city}, ${formData.state}`;

    try {
      await axios.post('http://localhost:5000/api/jobs/post', {
        title: formData.title,
        category: formData.category,
        description: formData.description,
        budget: formData.budget,
        location: fullLocation,
        postedBy: userId
      });

      alert('✅ Job Posted Successfully!');
      navigate('/'); 
    } catch (err) {
      console.error(err);
      alert('Failed to post job. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.formCard}>
        <h2 style={styles.title}>🚀 Post a New Job</h2>
        
        <form onSubmit={handleSubmit} style={styles.form}>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>Job Title</label>
            <input 
              type="text" 
              name="title" 
              placeholder="e.g. Need a Plumber for Bathroom Fitting" 
              value={formData.title} 
              onChange={handleChange} 
              style={styles.input} 
              required 
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Category</label>
            <select name="category" value={formData.category} onChange={handleChange} style={styles.select} required>
              <option value="">Select a Category...</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div style={styles.addressSection}>
            <label style={styles.sectionLabel}>📍 Job Location</label>
            
            <div style={styles.inputGroup}>
                <label style={styles.subLabel}>Address Line 1 <span style={styles.required}>*</span></label>
                <input 
                  type="text" 
                  name="addressLine1" 
                  placeholder="House No, Flat No, Floor" 
                  value={formData.addressLine1} 
                  onChange={handleChange} 
                  style={styles.input} 
                  required 
                />
            </div>

            <div style={styles.inputGroup}>
                <label style={styles.subLabel}>Address Line 2 <span style={styles.required}>*</span></label>
                <input 
                  type="text" 
                  name="addressLine2" 
                  placeholder="Street Name, Locality, Society" 
                  value={formData.addressLine2} 
                  onChange={handleChange} 
                  style={styles.input} 
                  required 
                />
            </div>

            <div style={styles.inputGroup}>
                <label style={styles.subLabel}>Landmark <span style={styles.optional}>(Optional)</span></label>
                <input 
                  type="text" 
                  name="landmark" 
                  placeholder="e.g. Near City Hospital" 
                  value={formData.landmark} 
                  onChange={handleChange} 
                  style={styles.input} 
                />
            </div>

            <div style={styles.row}>
                <div style={styles.halfWidth}>
                    <label style={styles.subLabel}>State <span style={styles.required}>*</span></label>
                    <select 
                        name="state" 
                        value={formData.state} 
                        onChange={handleStateChange} 
                        style={styles.select} 
                        required
                    >
                        <option value="">Select State</option>
                        {Object.keys(locationData).sort().map((state) => (
                            <option key={state} value={state}>{state}</option>
                        ))}
                    </select>
                </div>

                <div style={styles.halfWidth}>
                    <label style={styles.subLabel}>City <span style={styles.required}>*</span></label>
                    <select 
                        name="city" 
                        value={formData.city} 
                        onChange={handleChange} 
                        style={styles.select} 
                        required
                        disabled={!formData.state}
                    >
                        <option value="">Select City</option>
                        {formData.state && locationData[formData.state].sort().map((city) => (
                            <option key={city} value={city}>{city}</option>
                        ))}
                    </select>
                </div>
            </div>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Task Description</label>
            <textarea 
              name="description" 
              placeholder="Describe the work to be done..." 
              value={formData.description} 
              onChange={handleChange} 
              style={styles.textarea} 
              required 
            />
          </div>

          {/* --- STRICT POSITIVE NUMBER INPUT --- */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Budget (₹)</label>
            <input 
              type="number" 
              name="budget" 
              placeholder="e.g. 500" 
              value={formData.budget} 
              onChange={handleChange} 
              min="1" // Rule 1: No Negatives
              onKeyDown={(e) => {
                  // Rule 2: Block 'e', 'E' (alphabets), '+' and '-' (signs), and '.' (decimal)
                  if (["e", "E", "+", "-", "."].includes(e.key)) {
                      e.preventDefault();
                  }
              }}
              style={styles.input} 
              required 
            />
          </div>

          <button type="submit" style={styles.submitBtn} disabled={isLoading}>
            {isLoading ? "Posting..." : "🚀 Post Job Now"}
          </button>

        </form>
      </div>
    </div>
  );
};

const styles = {
  container: { display: "flex", justifyContent: "center", padding: "40px 20px", backgroundColor: "#f0f2f5", minHeight: "100vh" },
  formCard: { backgroundColor: "white", padding: "40px", borderRadius: "15px", boxShadow: "0 8px 30px rgba(0,0,0,0.12)", width: "100%", maxWidth: "700px" },
  title: { textAlign: "center", marginBottom: "30px", color: "#1a202c", fontSize: "1.8rem" },
  form: { display: "flex", flexDirection: "column", gap: "20px" },
  
  inputGroup: { display: "flex", flexDirection: "column", gap: "8px" },
  label: { fontWeight: "bold", color: "#2d3748", fontSize: "1rem" },
  subLabel: { fontSize: "0.9rem", color: "#4a5568", marginBottom: "4px", display: "block" },
  required: { color: "#e53e3e" },
  optional: { color: "#718096", fontSize: "0.8rem", fontWeight: "normal" },

  input: { padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e0", fontSize: "1rem", transition: "border 0.2s" },
  select: { padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e0", fontSize: "1rem", backgroundColor: "white", width: "100%" },
  textarea: { padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e0", fontSize: "1rem", minHeight: "100px", resize: "vertical" },
  
  addressSection: { backgroundColor: "#f8fafc", padding: "20px", borderRadius: "10px", border: "1px solid #e2e8f0" },
  sectionLabel: { fontWeight: "bold", color: "#2b6cb0", marginBottom: "15px", display: "block", fontSize: "1.1rem" },
  
  row: { display: "flex", gap: "15px", marginTop: "10px" },
  halfWidth: { flex: 1 },

  submitBtn: { padding: "16px", backgroundColor: "#3182ce", color: "white", border: "none", borderRadius: "8px", fontSize: "1.1rem", fontWeight: "bold", cursor: "pointer", marginTop: "10px", transition: "background 0.3s" }
};

export default PostJob;