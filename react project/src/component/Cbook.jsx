import React, { useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
export default function Cbook() {
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        mobile: '',
        Amount: '',
        paymentMethod: '',
    });

    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required.';
        if (!formData.address.trim()) newErrors.address = 'Address is required.';
        if (!formData.Amount.trim()) newErrors.Amount = 'Amount is required.';
        if (!/^\d{10}$/.test(formData.mobile)) newErrors.mobile = 'Mobile number must be 10 digits.';
        if (!formData.paymentMethod) newErrors.paymentMethod = 'Select a payment method.';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            console.log('User Details:', formData);
            setSubmitted(true);
        }
    };


    const upiString = 'upi://pay?pa=yourupiid@bank&pn=YourName&am=150&cu=INR';


    return (
        <>
            <div style={{ maxWidth: '400px', margin: 'auto' }}>
                <h2 className='mt-5'>Customer Details Form</h2>

                {!submitted ? (
                    <form onSubmit={handleSubmit}>
                        <label>Name:</label><br />
                        <input
                            type="text"
                            className='form-control'
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                        {errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}<br />

                        <label>Address:</label><br />
                        <textarea
                            name="address" className='form-control'
                            value={formData.address}
                            onChange={handleChange}
                        />
                        {errors.address && <p style={{ color: 'red' }}>{errors.address}</p>}<br />

                        <label>Amount:</label><br />
                        <input type='number'
                            name="Amount" className='form-control'
                            value={formData.Amount}
                            onChange={handleChange}
                        />
                        {errors.Amount && <p style={{ color: 'red' }}>{errors.Amount}</p>}<br />

                        <label>Mobile Number:</label><br />
                        <input
                            type="tel" className='form-control'
                            name="mobile"
                            value={formData.mobile}
                            onChange={handleChange}
                            placeholder="e.g. 9876543210"
                        />
                        {errors.mobile && <p style={{ color: 'red' }}>{errors.mobile}</p>}<br />

                        <label>Payment Method:</label><br />
                        <select
                            name="paymentMethod"
                            value={formData.paymentMethod}
                            onChange={handleChange}
                            className='form-control'
                        >
                            <option value="">-- Select Payment --</option>
                            <option value="Cash">Cash</option>
                            <option value={upiString} size={200}>Online Method</option>
                        </select>
                        {errors.paymentMethod && <p style={{ color: 'red' }}>{errors.paymentMethod}</p>}<br />

                        <button type="submit" className='form-control'>Submit</button>
                    </form>
                ) : (
                
                    <div className="payment-bill">
                        <h2 className="bill-header">Payment Receipt</h2>
                        <hr />

                        <div className="bill-section">
                            <p><strong>Name:</strong> {formData.name}</p>
                            <p><strong>Address:</strong> {formData.address}</p>
                            <p><strong>Mobile:</strong> {formData.mobile}</p>
                            <p><strong>Amount Paid:</strong> ₹{formData.Amount}</p>
                            <p>
                                <strong>Payment Method:</strong>{" "}
                                {formData.paymentMethod === upiString ? "Online (UPI)" : formData.paymentMethod}
                            </p>
                        </div>

                        {formData.paymentMethod === upiString && (
                            <div className="qr-section">
                                <p><strong>Scan to Pay:</strong></p>
                                <QRCodeCanvas value={upiString} size={150} />
                            </div>
                        )}

                        <hr />
                        <p className="bill-footer">✅ Thank you for your payment!</p>
                    </div>

                )}
            </div>

        </>

    )
}
