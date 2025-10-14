import React, { useState } from "react";

const UserSettings = () => {
  const [formData, setFormData] = useState({
    fullName: "Andrew Ainlry",
    email: "andrew.ainlry@example.com",
    phone: "+1 (555) 123-4567",
    address: "492 7th New York, NY 10034, USA",
  });

  const [formErrors, setFormErrors] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
  });

  const [isFormValid, setIsFormValid] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFormDirty, setIsFormDirty] = useState(false);

  const [notifications, setNotifications] = useState({
    jobUpdates: true,
    messages: true,
    vibrate: false,
    pushNotification: true,
  });

  // Validation functions
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-()]/g, ""));
  };

  const validateForm = () => {
    const errors = {};
    let isValid = true;

    // Validate Full Name
    if (!formData.fullName.trim()) {
      errors.fullName = "Full name is required";
      isValid = false;
    } else if (formData.fullName.trim().length < 2) {
      errors.fullName = "Full name must be at least 2 characters";
      isValid = false;
    }

    // Validate Email
    if (!formData.email.trim()) {
      errors.email = "Email is required";
      isValid = false;
    } else if (!validateEmail(formData.email)) {
      errors.email = "Please enter a valid email address";
      isValid = false;
    }

    // Validate Phone
    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
      isValid = false;
    } else if (!validatePhone(formData.phone)) {
      errors.phone = "Please enter a valid phone number";
      isValid = false;
    }

    setFormErrors(errors);
    setIsFormValid(isValid);
    return isValid;
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setIsFormDirty(true);

    // Clear error when user starts typing
    if (formErrors[field]) {
      setFormErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const handleInputBlur = () => {
    // Validate individual field on blur
    validateForm();
  };

  const handleNotificationToggle = (field) => {
    setNotifications((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      console.log("Form submitted successfully:", { formData, notifications });

      // Show success message (you can add a toast notification here)
      alert("Settings saved successfully!");
      setIsFormDirty(false);
    } catch (error) {
      console.error("Error saving settings:", error);
      alert("Error saving settings. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveChanges = () => {
    handleFormSubmit(new Event("submit"));
  };

  const handleLogout = () => {
    // Handle logout logic
    console.log("Logging out");
  };

  return (
    <div className="flex flex-col lg:flex-row rounded-2xl overflow-hidden">
      <div className="w-full bg-white rounded-t-2xl lg:rounded-t-none lg:rounded-l-2xl p-4 lg:p-6 flex flex-col h-full">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-xl font-medium mb-2">Setting</h1>
          <p className="text-[#676D7C] text-[13px]">
            Review and approve contractor-submitted project changes
          </p>
        </div>

        {/* Basic Information Section */}
        <form
          onSubmit={handleFormSubmit}
          className="bg-[#F9FAFE] border border-[#2A2A2A08] rounded-2xl p-6 mb-6"
        >
          <h2 className="text-xl font-semibold text-secondary mb-6">
            Basic Information
          </h2>

          <div className="space-y-4">
            {/* Full Name Field */}
            <div className="space-y-1">
              <div
                className={`flex items-center bg-white border rounded-2xl p-4 ${
                  formErrors.fullName ? "border-red-500" : "border-[#00000008]"
                }`}
              >
                <div className="w-6 h-6 mr-4 flex items-center justify-center">
                  <svg
                    className={`w-5 h-5 ${
                      formErrors.fullName ? "text-red-500" : "text-gray-600"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-secondary mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) =>
                      handleInputChange("fullName", e.target.value)
                    }
                    onBlur={() => handleInputBlur("fullName")}
                    className={`w-full bg-transparent text-gray-900 placeholder-gray-500 focus:outline-none ${
                      formErrors.fullName ? "text-red-500" : ""
                    }`}
                    placeholder="Enter your full name"
                    required
                  />
                </div>
              </div>
              {formErrors.fullName && (
                <p className="text-red-500 text-sm mt-1 ml-2">
                  {formErrors.fullName}
                </p>
              )}
            </div>

            {/* Email Field */}
            <div className="space-y-1">
              <div
                className={`flex items-center bg-white border rounded-xl p-4 ${
                  formErrors.email ? "border-red-500" : "border-[#00000008]"
                }`}
              >
                <div className="w-6 h-6 mr-4 flex items-center justify-center">
                  <svg
                    className={`w-5 h-5 ${
                      formErrors.email ? "text-red-500" : "text-gray-600"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-secondary mb-1">
                    E-Mail <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    onBlur={() => handleInputBlur("email")}
                    className={`w-full bg-transparent text-gray-900 placeholder-gray-500 focus:outline-none ${
                      formErrors.email ? "text-red-500" : ""
                    }`}
                    placeholder="Enter your email address"
                    required
                  />
                </div>
              </div>
              {formErrors.email && (
                <p className="text-red-500 text-sm mt-1 ml-2">
                  {formErrors.email}
                </p>
              )}
            </div>

            {/* Phone Field */}
            <div className="space-y-1">
              <div
                className={`flex items-center bg-white border rounded-xl p-4 ${
                  formErrors.phone ? "border-red-500" : "border-[#00000008]"
                }`}
              >
                <div className="w-6 h-6 mr-4 flex items-center justify-center">
                  <svg
                    className={`w-5 h-5 ${
                      formErrors.phone ? "text-red-500" : "text-gray-600"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-secondary mb-1">
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    onBlur={() => handleInputBlur("phone")}
                    className={`w-full bg-transparent text-gray-900 placeholder-gray-500 focus:outline-none ${
                      formErrors.phone ? "text-red-500" : ""
                    }`}
                    placeholder="Enter your phone number"
                    required
                  />
                </div>
              </div>
              {formErrors.phone && (
                <p className="text-red-500 text-sm mt-1 ml-2">
                  {formErrors.phone}
                </p>
              )}
            </div>

            {/* Address Field */}
            <div className="space-y-1">
              <div
                className={`flex items-center bg-white border rounded-xl p-4 ${
                  formErrors.address ? "border-red-500" : "border-[#00000008]"
                }`}
              >
                <div className="w-6 h-6 mr-4 flex items-center justify-center">
                  <svg
                    className={`w-5 h-5 ${
                      formErrors.address ? "text-red-500" : "text-gray-600"
                    }`}
                    width="16"
                    height="20"
                    viewBox="0 0 16 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                      d="M7.99961 0.5C10.0285 0.5 11.9743 1.30598 13.409 2.74063C14.8436 4.17529 15.6496 6.12109 15.6496 8.15C15.6496 10.7629 14.225 12.9015 12.7239 14.4358C11.9739 15.194 11.1556 15.8815 10.2793 16.4894L9.91721 16.7359L9.74721 16.8489L9.42676 17.0529L9.14116 17.2272L8.78756 17.4329C8.54755 17.5698 8.27597 17.6419 7.99961 17.6419C7.72325 17.6419 7.45167 17.5698 7.21166 17.4329L6.85806 17.2272L6.41606 16.9552L6.25286 16.8489L5.90436 16.6169C4.95902 15.9772 4.07848 15.2467 3.27531 14.4358C1.77421 12.9007 0.349609 10.7629 0.349609 8.15C0.349609 6.12109 1.15559 4.17529 2.59024 2.74063C4.0249 1.30598 5.9707 0.5 7.99961 0.5ZM7.99961 2.2C6.42157 2.2 4.90817 2.82687 3.79232 3.94271C2.67648 5.05856 2.04961 6.57196 2.04961 8.15C2.04961 10.1237 3.13081 11.856 4.48996 13.2466C5.07436 13.8382 5.70602 14.3812 6.37866 14.8701L6.76796 15.1472C6.89376 15.235 7.01474 15.3166 7.13091 15.392L7.46241 15.6045L7.75396 15.7822L7.99961 15.9258L8.38636 15.6972L8.69831 15.5017C8.86434 15.3963 9.04199 15.2781 9.23126 15.1472L9.62056 14.8701C10.2932 14.3812 10.9249 13.8382 11.5093 13.2466C12.8684 11.8569 13.9496 10.1237 13.9496 8.15C13.9496 6.57196 13.3227 5.05856 12.2069 3.94271C11.0911 2.82687 9.57765 2.2 7.99961 2.2ZM7.99961 4.75C8.90135 4.75 9.76615 5.10821 10.4038 5.74584C11.0414 6.38346 11.3996 7.24826 11.3996 8.15C11.3996 9.05174 11.0414 9.91654 10.4038 10.5542C9.76615 11.1918 8.90135 11.55 7.99961 11.55C7.09787 11.55 6.23307 11.1918 5.59545 10.5542C4.95782 9.91654 4.59961 9.05174 4.59961 8.15C4.59961 7.24826 4.95782 6.38346 5.59545 5.74584C6.23307 5.10821 7.09787 4.75 7.99961 4.75ZM7.99961 6.45C7.54874 6.45 7.11634 6.62911 6.79753 6.94792C6.47872 7.26673 6.29961 7.69913 6.29961 8.15C6.29961 8.60087 6.47872 9.03327 6.79753 9.35208C7.11634 9.67089 7.54874 9.85 7.99961 9.85C8.45048 9.85 8.88288 9.67089 9.20169 9.35208C9.5205 9.03327 9.69961 8.60087 9.69961 8.15C9.69961 7.69913 9.5205 7.26673 9.20169 6.94792C8.88288 6.62911 8.45048 6.45 7.99961 6.45Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-secondary mb-1">
                    Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) =>
                      handleInputChange("address", e.target.value)
                    }
                    onBlur={() => handleInputBlur("address")}
                    className={`w-full bg-transparent text-gray-900 placeholder-gray-500 focus:outline-none ${
                      formErrors.address ? "text-red-500" : ""
                    }`}
                    placeholder="Enter your address"
                    required
                  />
                </div>
              </div>
              {formErrors.address && (
                <p className="text-red-500 text-sm mt-1 ml-2">
                  {formErrors.address}
                </p>
              )}
            </div>
          </div>
        </form>

        {/* Notification Section */}
        <div className="bg-[#F9FAFE] border border-[#2A2A2A08] rounded-2xl p-6 mb-8 w-full xl:w-[50%]">
          <h2 className="text-xl font-semibold text-secondary mb-6">
            Notification
          </h2>

          <div className="space-y-6">
            {/* Job Updates */}
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="text-sm font-medium text-secondary mb-1">
                  Job Updates
                </div>
                <div className="text-[0.8125rem] text-[#676D7C] font-poppins">
                  Get Notified about job progress
                </div>
              </div>
              <button
                onClick={() => handleNotificationToggle("jobUpdates")}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notifications.jobUpdates ? "bg-blue-500" : "bg-gray-300"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notifications.jobUpdates ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {/* Messages */}
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="text-sm font-medium text-secondary mb-1">
                  Messages
                </div>
                <div className="text-[0.8125rem] text-[#676D7C] font-poppins">
                  Receive messages notification
                </div>
              </div>
              <button
                onClick={() => handleNotificationToggle("messages")}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notifications.messages ? "bg-blue-500" : "bg-gray-300"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notifications.messages ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {/* Vibrate */}
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="text-sm font-medium text-secondary mb-1">
                  Vibrate
                </div>
                <div className="text-[0.8125rem] text-[#676D7C] font-poppins">
                  Receive messages notification
                </div>
              </div>
              <button
                onClick={() => handleNotificationToggle("vibrate")}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notifications.vibrate ? "bg-blue-500" : "bg-gray-300"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notifications.vibrate ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {/* Push Notification */}
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="text-sm font-medium text-secondary mb-1">
                  Push Notification
                </div>
                <div className="text-[0.8125rem] text-[#676D7C] font-poppins">
                  Mobile push notification
                </div>
              </div>
              <button
                onClick={() => handleNotificationToggle("pushNotification")}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  notifications.pushNotification ? "bg-blue-500" : "bg-gray-300"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    notifications.pushNotification
                      ? "translate-x-6"
                      : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-4">
          <button
            type="submit"
            onClick={handleSaveChanges}
            disabled={isSubmitting || (!isFormValid && isFormDirty)}
            className={`px-6 py-3 min-w-[150px] text-white font-medium rounded-xl transition-colors shadow-lg flex items-center justify-center ${
              isSubmitting || (!isFormValid && isFormDirty)
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-primary-500 hover:bg-primary-600"
            }`}
          >
            {isSubmitting ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Saving...
              </>
            ) : (
              "Save Changes"
            )}
          </button>
          <button
            onClick={handleLogout}
            className="px-6 py-3 bg-secondary-500 min-w-[150px] text-white font-medium rounded-xl hover:bg-secondary-600 transition-colors shadow-lg"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserSettings;
