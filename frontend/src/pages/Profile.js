import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Profile = () => {
    const [user, setUser] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    
    // Main form data
    const [formData, setFormData] = useState({
        phone: '', email: '', dob: '', address: '', specialization: ''
    });

    // Separate state for the elaborated address fields
    const [addressParts, setAddressParts] = useState({
        street: '',
        city: '',
        state: '',
        pincode: ''
    });

    const [dobError, setDobError] = useState(false);
    const userId = localStorage.getItem('userId');

    // List of States (You can add more)
    const indianStates = [
        "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", 
        "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", 
        "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", 
        "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", 
        "Uttarakhand", "West Bengal", "Delhi"
    ];

    useEffect(() => {
        axios.get(`http://localhost:5000/api/auth/profile/${userId}`)
            .then(res => {
                setUser(res.data);
                const fetchedAddress = res.data.address || '';
                
                // Initialize main form data
                setFormData({
                    phone: res.data.phone || '',
                    email: res.data.email || '',
                    dob: res.data.dob || '',
                    address: fetchedAddress,
                    specialization: res.data.specialization || ''
                });

                // Try to pre-fill the elaborated address fields if the address exists
                // Note: This is a simple split, it might not be perfect for old data
                const parts = fetchedAddress.split(', ');
                if (parts.length >= 3) {
                     // Assuming format: Street, City, State - Pincode
                    const statePin = parts[2] ? parts[2].split(' - ') : [];
                    setAddressParts({
                        street: parts[0] || '',
                        city: parts[1] || '',
                        state: statePin[0] || '',
                        pincode: statePin[1] || ''
                    });
                } else {
                    // If address format is old/simple, just put it all in street
                    setAddressParts({ street: fetchedAddress, city: '', state: '', pincode: '' });
                }
            });
    }, [userId]);

    const handleDateChange = (e) => {
        const inputDate = e.target.value;
        setFormData({ ...formData, dob: inputDate });

        if (inputDate) {
            const today = new Date();
            const birthDate = new Date(inputDate);
            let age = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();
            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }
            setDobError(age < 18);
        } else {
            setDobError(false);
        }
    };

    // Handle changes for the 4 address fields
    const handleAddressPartChange = (e) => {
        setAddressParts({ ...addressParts, [e.target.name]: e.target.value });
    };

    const handleSave = async () => {
        if (dobError) {
            alert("You must be 18 years or older to update your profile.");
            return;
        }

        // Combine the 4 fields into one String for the database
        const finalAddress = `${addressParts.street}, ${addressParts.city}, ${addressParts.state} - ${addressParts.pincode}`;

        try {
            const res = await axios.put('http://localhost:5000/api/auth/profile/update', {
                userId, 
                ...formData,
                address: finalAddress // Overwrite the address field with the combined string
            });

            setUser(res.data); 
            // Update local formData address to match what we just saved
            setFormData({ ...formData, address: finalAddress });
            setIsEditing(false); 
            alert("Profile Updated Successfully!");
        } catch (err) { 
            console.error(err);
            alert("Update failed: " + (err.response?.data?.message || "Server Error")); 
        }
    };

    if (!user) return <p>Loading...</p>;

    return (
        <div style={{ padding: '40px', maxWidth: '600px', margin: 'auto' }}>
            <div style={{ border: '1px solid #ddd', padding: '25px', borderRadius: '12px', background: '#fff' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <h2>User Profile</h2>
                    <button onClick={() => setIsEditing(!isEditing)} style={styles.editBtn}>
                        {isEditing ? "Cancel" : "Edit Profile"}
                    </button>
                </div>

                <div style={styles.infoList}>
                    <p><strong>Name:</strong> {user.name}</p>
                    
                    <strong>Email:</strong>
                    {isEditing ? <input style={styles.input} value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} /> : <p>{user.email}</p>}

                    <strong>Phone:</strong>
                    {isEditing ? <input style={styles.input} value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} /> : <p>{user.phone || "Not set"}</p>}

                    <strong>Date of Birth:</strong>
                    {isEditing ? (
                        <>
                            <input 
                                type="date" 
                                value={formData.dob} 
                                onChange={handleDateChange} 
                                style={{
                                    ...styles.input,
                                    border: dobError ? '2px solid red' : '1px solid #ccc',
                                    outline: dobError ? 'none' : 'initial'
                                }} 
                            />
                            {dobError && <span style={{ color: 'red', fontSize: '12px', marginTop: '-10px', marginBottom: '10px' }}>Must be 18 years or older</span>}
                        </>
                    ) : (
                        <p>{user.dob || "Not set"}</p>
                    )}

                    {/* --- ELABORATED ADDRESS SECTION --- */}
                    <strong>Address:</strong>
                    {isEditing ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '15px' }}>
                            <input 
                                name="street" 
                                placeholder="Street / Locality" 
                                value={addressParts.street} 
                                onChange={handleAddressPartChange} 
                                style={styles.input} 
                            />
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <input 
                                    name="city" 
                                    placeholder="City" 
                                    value={addressParts.city} 
                                    onChange={handleAddressPartChange} 
                                    style={{...styles.input, flex: 1}} 
                                />
                                <input 
                                    name="pincode" 
                                    placeholder="Pin Code" 
                                    value={addressParts.pincode} 
                                    onChange={handleAddressPartChange} 
                                    style={{...styles.input, flex: 1}} 
                                />
                            </div>
                            <select 
                                name="state" 
                                value={addressParts.state} 
                                onChange={handleAddressPartChange} 
                                style={styles.input}
                            >
                                <option value="">Select State</option>
                                {indianStates.map(state => (
                                    <option key={state} value={state}>{state}</option>
                                ))}
                            </select>
                        </div>
                    ) : (
                        // In View mode, show the combined address
                        <p>{user.address || "Not set"}</p>
                    )}

                    <strong>Specialization:</strong>
                    {isEditing ? <input style={styles.input} value={formData.specialization} onChange={e => setFormData({...formData, specialization: e.target.value})} /> : <p>{user.specialization || "Not set"}</p>}
                </div>

                {isEditing && <button onClick={handleSave} style={styles.saveBtn} disabled={dobError}>Save All Changes</button>}
            </div>
        </div>
    );
};

const styles = {
    infoList: { marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '5px' },
    input: { padding: '10px', marginBottom: '5px', borderRadius: '5px', border: '1px solid #ccc', width: '100%', boxSizing: 'border-box' },
    editBtn: { background: '#3498db', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' },
    saveBtn: { width: '100%', background: '#27ae60', color: 'white', border: 'none', padding: '12px', borderRadius: '5px', cursor: 'pointer', marginTop: '10px' }
};

export default Profile;