import React, { useState, useEffect, useCallback } from "react";

const PostJobModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    jobTitle: "",
    jobDescription: "",
    budgetRange: "",
    timeline: "",
    zipCode: "",
    projectImages: [],
  });

  const [errors, setErrors] = useState({});

  const budgetRanges = [
    "Under $1,000",
    "$1,000 - $5,000",
    "$5,000 - $10,000",
    "$10,000 - $25,000",
    "$25,000 - $50,000",
    "Over $50,000",
  ];

  // Close on ESC key
  const escHandler = useCallback(
    (e) => {
      if (e.key === "Escape") handleCancel();
    },
    [] // eslint-disable-line
  );

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      // Disable body scroll
      document.body.style.overflow = "hidden";
      // Add event listener for ESC key
      window.addEventListener("keydown", escHandler);
    } else {
      // Re-enable body scroll
      document.body.style.overflow = "unset";
    }

    // Cleanup function
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", escHandler);
    };
  }, [isOpen, escHandler]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files);
    const validFiles = files
      .filter((file) => {
        const isValidType = ["image/png", "image/jpeg", "image/webp"].includes(
          file.type
        );
        const isValidSize = file.size <= 5 * 1024 * 1024; // 5MB
        return isValidType && isValidSize;
      })
      .map((file) =>
        Object.assign(file, { preview: URL.createObjectURL(file) })
      );

    if (validFiles.length + formData.projectImages.length > 5) {
      alert("Maximum 5 images allowed");
      return;
    }

    setFormData((prev) => ({
      ...prev,
      projectImages: [...prev.projectImages, ...validFiles],
    }));
  };

  const removeImage = (index) => {
    const imageToRemove = formData.projectImages[index];
    if (imageToRemove?.preview) {
      URL.revokeObjectURL(imageToRemove.preview);
    }
    setFormData((prev) => ({
      ...prev,
      projectImages: prev.projectImages.filter((_, i) => i !== index),
    }));
  };

  // Cleanup previews when unmounting
  useEffect(() => {
    return () => {
      formData.projectImages.forEach((file) =>
        file.preview ? URL.revokeObjectURL(file.preview) : null
      );
    };
  }, [formData.projectImages]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.jobTitle.trim()) {
      newErrors.jobTitle = "Job title is required";
    }

    if (!formData.jobDescription.trim()) {
      newErrors.jobDescription = "Job description is required";
    }

    if (!formData.budgetRange) {
      newErrors.budgetRange = "Please select a budget range";
    }

    if (!formData.timeline) {
      newErrors.timeline = "Please select a timeline";
    } else if (new Date(formData.timeline) < new Date()) {
      newErrors.timeline = "Timeline must be a future date";
    }

    if (!formData.zipCode.trim()) {
      newErrors.zipCode = "ZIP code is required";
    } else if (!/^\d{4,6}$/.test(formData.zipCode)) {
      newErrors.zipCode = "Please enter a valid ZIP code";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      console.log("Form submitted:", formData);
      // Example: await fetch("/api/jobs", { method: "POST", body: JSON.stringify(formData) });
      handleCancel(); // reset + close
    }
  };

  const handleCancel = () => {
    // revoke previews before reset
    formData.projectImages.forEach((file) =>
      file.preview ? URL.revokeObjectURL(file.preview) : null
    );

    setFormData({
      jobTitle: "",
      jobDescription: "",
      budgetRange: "",
      timeline: "",
      zipCode: "",
      projectImages: [],
    });
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="post-job-title"
      onClick={handleCancel}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 9999,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        margin: 0,
        padding: "1rem",
      }}
    >
      <div
        className="bg-white w-[90%] max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl rounded-2xl modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <h2
            id="post-job-title"
            className="text-2xl font-bold text-gray-900 mb-2"
          >
            Post a Job
          </h2>
          <p className="text-gray-600 text-sm">
            Describe your project and get quotes from qualified contractors in
            your area.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 modal-form">
          {/* Job Title */}
          <div>
            <label className="block text-[13px] font-medium text-[#2A2A2A] font-poppins mb-2">
              Job Title
            </label>
            <input
              type="text"
              value={formData.jobTitle}
              onChange={(e) => handleInputChange("jobTitle", e.target.value)}
              placeholder="e.g Kitchen renovation, Plumbing Repair"
              className={`w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-[#2A2A2A99] font-poppins text-xs ${
                errors.jobTitle
                  ? "border border-red-500"
                  : "border border-primary-100"
              }`}
              style={{ backgroundColor: "#F9FAFB" }}
            />
            {errors.jobTitle && (
              <p className="text-red-500 text-xs mt-1">{errors.jobTitle}</p>
            )}
          </div>

          {/* Job Description */}
          <div>
            <label className="block text-[13px] font-medium text-[#2A2A2A] font-poppins mb-2">
              Job Description
            </label>
            <textarea
              value={formData.jobDescription}
              onChange={(e) =>
                handleInputChange("jobDescription", e.target.value)
              }
              placeholder="Provide details about your projects, materials needed, scope of work and any specific requirements ......"
              rows={4}
              className={`w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none placeholder:text-[#2A2A2A99] font-poppins text-xs ${
                errors.jobDescription
                  ? "border border-red-500"
                  : "border border-primary-100"
              }`}
              style={{ backgroundColor: "#F9FAFB" }}
            />
            {errors.jobDescription && (
              <p className="text-red-500 text-xs mt-1">
                {errors.jobDescription}
              </p>
            )}
          </div>

          {/* Budget Range & Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Budget Range */}
            <div>
              <label className="block text-[13px] font-medium text-[#2A2A2A] font-poppins mb-2">
                Budget Range
              </label>
              <select
                value={formData.budgetRange}
                onChange={(e) =>
                  handleInputChange("budgetRange", e.target.value)
                }
                className={`w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-[#2A2A2A99] font-poppins text-xs ${
                  errors.budgetRange
                    ? "border border-red-500"
                    : "border border-primary-100"
                }`}
                style={{ backgroundColor: "#F9FAFB" }}
              >
                <option value="">Select your budget range</option>
                {budgetRanges.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
              {errors.budgetRange && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.budgetRange}
                </p>
              )}
            </div>

            {/* Timeline */}
            <div>
              <label className="block text-[13px] font-medium text-[#2A2A2A] font-poppins mb-2">
                Timeline
              </label>
              <input
                type="date"
                value={formData.timeline}
                onChange={(e) => handleInputChange("timeline", e.target.value)}
                className={`w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-[#2A2A2A99] font-poppins text-xs ${
                  errors.timeline
                    ? "border border-red-500"
                    : "border border-primary-100"
                }`}
                style={{ backgroundColor: "#F9FAFB" }}
              />
              {errors.timeline && (
                <p className="text-red-500 text-xs mt-1">{errors.timeline}</p>
              )}
            </div>
          </div>

          {/* ZIP Code */}
          <div>
            <label className="block text-[13px] font-medium text-[#2A2A2A] font-poppins mb-2">
              ZIP Code
            </label>
            <input
              type="text"
              value={formData.zipCode}
              onChange={(e) => handleInputChange("zipCode", e.target.value)}
              placeholder="12345"
              inputMode="numeric"
              className={`w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-[#2A2A2A99] font-poppins text-xs ${
                errors.zipCode
                  ? "border border-red-500"
                  : "border border-primary-100"
              }`}
              style={{ backgroundColor: "#F9FAFB" }}
            />
            {errors.zipCode && (
              <p className="text-red-500 text-xs mt-1">{errors.zipCode}</p>
            )}
          </div>

          {/* Project Images */}
          <div>
            <label className="block text-[13px] font-medium text-[#2A2A2A] font-poppins mb-2">
              Project Images
            </label>
            <div className="border-2 border-dashed border-gray-300 bg-[#F9FAFB] rounded-xl p-8 text-center hover:border-gray-400 transition-colors">
              <input
                type="file"
                multiple
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImageUpload}
                className="hidden"
                id="image-upload"
              />
              <label htmlFor="image-upload" className="cursor-pointer">
                <div className="flex flex-col items-center">
                  <svg
                    className="w-12 h-12 text-gray-400 mb-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <p className="text-[#2A2A2A] font-medium">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-gray-400 text-sm mt-1">
                    PNG, JPG, WEBP up to 5MB (max 5 images)
                  </p>
                </div>
              </label>
            </div>

            {/* Uploaded images */}
            {formData.projectImages.length > 0 && (
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-4">
                {formData.projectImages.map((file, index) => (
                  <div key={index} className="relative">
                    <img
                      src={file.preview}
                      alt={`Upload ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="bg-[#F4F6F8] rounded-xl p-4">
            <h3 className="text-primary text-sm font-semibold mb-2">
              What happens next?
            </h3>
            <p className="text-[#2A2A2A99] text-sm">
              Your job will be posted to our contractor network. Qualified
              professionals will review your request and send you quotes through
              the Contractor App.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 px-6 py-3 bg-[#F4F4F4] text-gray-700 border border-[#1D4ED814] rounded-xl font-semibold hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
            >
              Post Job & Open App
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostJobModal;
