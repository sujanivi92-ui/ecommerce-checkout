import { useState, useEffect } from 'react';

const CheckoutForm = () => {
  // Shipping Address State
  const [shippingAddress, setShippingAddress] = useState({
    name: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    pincode: ''
  });

  // Payment State
  const [paymentMode, setPaymentMode] = useState('COD');
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    upiId: ''
  });

  // Form State
  const [errors, setErrors] = useState({});
  const [isFormDisabled, setIsFormDisabled] = useState(false);
  const [isEditing, setIsEditing] = useState(true);
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Validation Regex
  const validationRules = {
    cardNumber: /^\d{16}$/,
    expiry: /^(0[1-9]|1[0-2])\/\d{2}$/,
    cvv: /^\d{3,4}$/,
    upiId: /^[\w.-]+@[\w]+$/,
    pincode: /^\d{6}$/,
    phone: /^\d{10}$/
  };

  // Validate individual field
  const validateField = (name, value) => {
    switch (name) {
      case 'cardNumber':
        return validationRules.cardNumber.test(value) ? '' : 'Card number must be 16 digits';
      case 'expiry':
        return validationRules.expiry.test(value) ? '' : 'Expiry must be in MM/YY format';
      case 'cvv':
        return validationRules.cvv.test(value) ? '' : 'CVV must be 3-4 digits';
      case 'upiId':
        return validationRules.upiId.test(value) ? '' : 'Invalid UPI ID format';
      case 'pincode':
        return validationRules.pincode.test(value) ? '' : 'Pincode must be 6 digits';
      case 'phone':
        return validationRules.phone.test(value) ? '' : 'Phone must be 10 digits';
      default:
        return value ? '' : 'This field is required';
    }
  };

  // Handle shipping address changes
  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setShippingAddress(prev => ({
      ...prev,
      [name]: value
    }));

    // Live validation
    const error = validateField(name, value);
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  // Handle payment details changes
  const handlePaymentChange = (e) => {
    const { name, value } = e.target;
    setPaymentDetails(prev => ({
      ...prev,
      [name]: value
    }));

    // Live validation
    const error = validateField(name, value);
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  // Validate entire form
  const validateForm = () => {
    const newErrors = {};

    // Validate shipping address
    Object.keys(shippingAddress).forEach(field => {
      const error = validateField(field, shippingAddress[field]);
      if (error) newErrors[field] = error;
    });

    // Validate payment details based on payment mode
    if (paymentMode === 'Card') {
      ['cardNumber', 'expiry', 'cvv'].forEach(field => {
        const error = validateField(field, paymentDetails[field]);
        if (error) newErrors[field] = error;
      });
    } else if (paymentMode === 'UPI') {
      const error = validateField('upiId', paymentDetails.upiId);
      if (error) newErrors.upiId = error;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Simulate API call
  const simulateCheckout = async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, orderId: Math.random().toString(36).substr(2, 9).toUpperCase() });
      }, 2000);
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      alert('Please fix the errors before submitting');
      return;
    }

    setIsFormDisabled(true);
    
    try {
      const result = await simulateCheckout();
      if (result.success) {
        setOrderPlaced(true);
        setIsEditing(false);
        
        // Reset form after 5 seconds
        setTimeout(() => {
          setOrderPlaced(false);
          setIsFormDisabled(false);
          setIsEditing(true);
          // Reset form fields
          setShippingAddress({
            name: '',
            phone: '',
            street: '',
            city: '',
            state: '',
            pincode: ''
          });
          setPaymentDetails({
            cardNumber: '',
            expiry: '',
            cvv: '',
            upiId: ''
          });
          setPaymentMode('COD');
        }, 5000);
      }
    } catch (error) {
      console.error('Checkout failed:', error);
      setIsFormDisabled(false);
    }
  };

  // Toggle edit mode
  const toggleEdit = () => {
    setIsEditing(!isEditing);
  };

  return (
    <div className={`checkout-form ${isFormDisabled ? 'form-disabled' : ''}`}>
      {orderPlaced && (
        <div className="success-message">
          <h3>🎉 Order Placed Successfully!</h3>
          <p>Your order has been confirmed. You will be redirected to the home page in 5 seconds.</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Shipping Address Section */}
        <div className="form-section">
          <h2 className="section-title">Shipping Address</h2>
          
          <div className="form-actions">
            <h3>Delivery Information</h3>
            {!isEditing && (
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={toggleEdit}
              >
                Edit Address
              </button>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={shippingAddress.name}
              onChange={handleAddressChange}
              disabled={!isEditing || isFormDisabled}
              className={errors.name ? 'error' : shippingAddress.name ? 'valid' : ''}
            />
            <div className="error-message">{errors.name}</div>
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={shippingAddress.phone}
              onChange={handleAddressChange}
              disabled={!isEditing || isFormDisabled}
              className={errors.phone ? 'error' : shippingAddress.phone ? 'valid' : ''}
            />
            <div className="error-message">{errors.phone}</div>
          </div>

          <div className="form-group">
            <label htmlFor="street">Street Address *</label>
            <input
              type="text"
              id="street"
              name="street"
              value={shippingAddress.street}
              onChange={handleAddressChange}
              disabled={!isEditing || isFormDisabled}
              className={errors.street ? 'error' : shippingAddress.street ? 'valid' : ''}
            />
            <div className="error-message">{errors.street}</div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="city">City *</label>
              <input
                type="text"
                id="city"
                name="city"
                value={shippingAddress.city}
                onChange={handleAddressChange}
                disabled={!isEditing || isFormDisabled}
                className={errors.city ? 'error' : shippingAddress.city ? 'valid' : ''}
              />
              <div className="error-message">{errors.city}</div>
            </div>

            <div className="form-group">
              <label htmlFor="state">State *</label>
              <input
                type="text"
                id="state"
                name="state"
                value={shippingAddress.state}
                onChange={handleAddressChange}
                disabled={!isEditing || isFormDisabled}
                className={errors.state ? 'error' : shippingAddress.state ? 'valid' : ''}
              />
              <div className="error-message">{errors.state}</div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="pincode">Pincode *</label>
            <input
              type="text"
              id="pincode"
              name="pincode"
              value={shippingAddress.pincode}
              onChange={handleAddressChange}
              disabled={!isEditing || isFormDisabled}
              className={errors.pincode ? 'error' : shippingAddress.pincode ? 'valid' : ''}
            />
            <div className="error-message">{errors.pincode}</div>
          </div>
        </div>

        {/* Payment Details Section */}
        <div className="form-section">
          <h2 className="section-title">Payment Details</h2>
          
          <div className="payment-options">
            <label className="payment-option">
              <input
                type="radio"
                name="paymentMode"
                value="Card"
                checked={paymentMode === 'Card'}
                onChange={(e) => setPaymentMode(e.target.value)}
                disabled={isFormDisabled}
              />
              Credit/Debit Card
            </label>
            
            <label className="payment-option">
              <input
                type="radio"
                name="paymentMode"
                value="UPI"
                checked={paymentMode === 'UPI'}
                onChange={(e) => setPaymentMode(e.target.value)}
                disabled={isFormDisabled}
              />
              UPI
            </label>
            
            <label className="payment-option">
              <input
                type="radio"
                name="paymentMode"
                value="COD"
                checked={paymentMode === 'COD'}
                onChange={(e) => setPaymentMode(e.target.value)}
                disabled={isFormDisabled}
              />
              Cash on Delivery
            </label>
          </div>

          {/* Conditional Rendering based on Payment Mode */}
          {paymentMode === 'Card' && (
            <div className="payment-details">
              <div className="form-group">
                <label htmlFor="cardNumber">Card Number *</label>
                <input
                  type="text"
                  id="cardNumber"
                  name="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  value={paymentDetails.cardNumber}
                  onChange={handlePaymentChange}
                  disabled={isFormDisabled}
                  className={errors.cardNumber ? 'error' : paymentDetails.cardNumber ? 'valid' : ''}
                />
                <div className="error-message">{errors.cardNumber}</div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="expiry">Expiry Date (MM/YY) *</label>
                  <input
                    type="text"
                    id="expiry"
                    name="expiry"
                    placeholder="MM/YY"
                    value={paymentDetails.expiry}
                    onChange={handlePaymentChange}
                    disabled={isFormDisabled}
                    className={errors.expiry ? 'error' : paymentDetails.expiry ? 'valid' : ''}
                  />
                  <div className="error-message">{errors.expiry}</div>
                </div>

                <div className="form-group">
                  <label htmlFor="cvv">CVV *</label>
                  <input
                    type="text"
                    id="cvv"
                    name="cvv"
                    placeholder="123"
                    value={paymentDetails.cvv}
                    onChange={handlePaymentChange}
                    disabled={isFormDisabled}
                    className={errors.cvv ? 'error' : paymentDetails.cvv ? 'valid' : ''}
                  />
                  <div className="error-message">{errors.cvv}</div>
                </div>
              </div>
            </div>
          )}

          {paymentMode === 'UPI' && (
            <div className="payment-details">
              <div className="form-group">
                <label htmlFor="upiId">UPI ID *</label>
                <input
                  type="text"
                  id="upiId"
                  name="upiId"
                  placeholder="yourname@upi"
                  value={paymentDetails.upiId}
                  onChange={handlePaymentChange}
                  disabled={isFormDisabled}
                  className={errors.upiId ? 'error' : paymentDetails.upiId ? 'valid' : ''}
                />
                <div className="error-message">{errors.upiId}</div>
              </div>
            </div>
          )}

          {paymentMode === 'COD' && (
            <div className="payment-details">
              <p>Pay when your order is delivered</p>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="form-actions">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={isFormDisabled || !isEditing}
          >
            {isFormDisabled ? 'Processing...' : 'Place Order'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CheckoutForm;