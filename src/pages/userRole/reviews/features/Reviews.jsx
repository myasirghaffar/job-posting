import React, { useState } from "react";

const Reviews = () => {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");

  const handleStarClick = (starIndex) => {
    setRating(starIndex + 1);
  };

  const handleSubmit = () => {
    // Handle submit logic here
    console.log("Rating:", rating, "Review:", review);
  };

  const handleLater = () => {
    // Handle later logic here
    console.log("User chose to leave feedback later");
  };

  return (
    <div className="w-full min-h-screen">
      {/* Header */}
      <div className="flex items-center mb-8">
        <button className="mr-4 p-3 bg-white hover:bg-gray-100 rounded-full transition-colors">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5.58872 11.5L6.71445 10.3743L3.05783 6.70967L15.9678 6.70967V5.11289L3.05783 5.11289L6.72243 1.44829L5.58872 0.322558L0 5.91128L5.58872 11.5Z"
              fill="#2A2A2A"
            />
          </svg>
        </button>
        <h1 className="text-xl font-medium text-secondary">Leave Feedback</h1>
      </div>
      <div className="bg-white rounded-t-xl p-6">
        <div className="w-full space-y-6">
          {/* Leave your Feedback Now Card */}
          <div className="">
            <h2 className="text-xl font-medium text-secondary mb-3">
              Leave your Feedback Now
            </h2>
            <p className="text-[#979797] text-base mb-8">
              Manage your trusted contractors and view work history.
            </p>

            {/* Contractor Info */}
            <div className="flex items-center bg-[#F4F7FE80] border border-[#8D90922B] rounded-xl p-4 space-x-4">
              <div className="w-14 h-14 bg-[#F3F4F6] rounded-full flex items-center justify-center">
                <svg
                  className="w-7 h-7 text-[#9CA3AF]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-medium text-secondary">
                  Alice Johnson
                </h3>
                <p className="text-xs text-[#9CA3AF]">
                  alice.johnson@company.com
                </p>
              </div>
            </div>
          </div>

          {/* Leave a Review Card */}
          <div className="bg-[#F4F7FE80] rounded-2xl p-8 shadow-sm border border-[#E5E7EB]">
            <h2 className="text-xl font-medium text-secondary mb-3">
              Leave a Review
            </h2>
            <p className="text-[#979797] text-base mb-8">
              How was your experience with our Amazing Alice Johnson
            </p>

            {/* Star Rating */}
            <div className="flex items-center  space-x-3 mb-8">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => handleStarClick(star - 1)}
                  className="focus:outline-none"
                >
                  <svg
                    width="27"
                    height="27"
                    viewBox="0 0 27 27"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                      d="M12.579 2.99491C12.1032 3.61559 11.5671 4.57439 10.787 5.97273L10.3921 6.68157L10.3209 6.80957C9.95863 7.46165 9.6507 8.01471 9.15681 8.38905C8.6581 8.76822 8.04949 8.90467 7.34186 9.06407L7.2042 9.09546L6.4362 9.26935C4.92072 9.6123 3.88826 9.84777 3.18305 10.1267C2.49354 10.3972 2.34863 10.6206 2.29308 10.7981C2.23391 10.9865 2.23271 11.2751 2.64327 11.9296C3.0623 12.5937 3.76871 13.4221 4.79996 14.6297L5.32404 15.2419L5.41461 15.347C5.90125 15.9145 6.30699 16.3879 6.49295 16.9868C6.67771 17.5821 6.61612 18.2065 6.54125 18.9648L6.52918 19.1061L6.44948 19.9236C6.2925 21.532 6.18865 22.6406 6.22367 23.4376C6.25989 24.2346 6.42774 24.4543 6.56178 24.5558C6.68012 24.6463 6.8999 24.7453 7.61598 24.5401C8.34413 24.3324 9.31259 23.8892 10.7315 23.2359L11.4512 22.905L11.5828 22.8447C12.2409 22.5392 12.8109 22.2759 13.434 22.2759C14.0571 22.2759 14.627 22.5392 15.2851 22.8435C15.3278 22.8644 15.3721 22.8845 15.418 22.9038L16.1365 23.2359C17.5553 23.8892 18.5238 24.3324 19.252 24.5401C19.968 24.7453 20.1878 24.6463 20.3061 24.5558C20.4402 24.4543 20.608 24.2333 20.6443 23.4376C20.6805 22.6406 20.5742 21.532 20.4185 19.9236L20.3388 19.1061L20.3267 18.9648C20.2518 18.2065 20.1902 17.5821 20.375 16.9868C20.5609 16.3879 20.9667 15.9145 21.4533 15.347L21.5439 15.2419L22.068 14.6297C23.0992 13.4221 23.8056 12.5937 24.2234 11.9296C24.6352 11.2751 24.634 10.9877 24.5748 10.7981C24.5193 10.6206 24.3744 10.3972 23.6849 10.1267C22.9785 9.84777 21.9472 9.6123 20.4317 9.26935L19.6637 9.09546L19.5261 9.06407C18.8184 8.90467 18.2098 8.76822 17.7111 8.38905C17.216 8.01471 16.9105 7.46285 16.547 6.80957L16.477 6.68157L16.0809 5.97273C15.3008 4.57439 14.7647 3.61559 14.2889 2.99491C13.8131 2.37423 13.5716 2.32109 13.434 2.32109C13.2963 2.32109 13.0536 2.37423 12.579 2.99491ZM11.142 1.89362C11.7156 1.14252 12.4269 0.509766 13.434 0.509766C14.4411 0.509766 15.1511 1.14252 15.7271 1.89362C16.2922 2.63264 16.8924 3.70857 17.6254 5.0236L18.0589 5.80005C18.5323 6.65017 18.6542 6.8313 18.8064 6.94723C18.9513 7.05712 19.1409 7.11991 20.0622 7.32882L20.9075 7.51961C22.3276 7.84082 23.4977 8.10527 24.349 8.44097C25.233 8.78995 26.007 9.30316 26.3053 10.2608C26.5999 11.2087 26.269 12.0805 25.757 12.8932C25.2595 13.6842 24.465 14.614 23.4941 15.7491L22.9205 16.4193C22.2962 17.1486 22.1658 17.3274 22.1042 17.5242C22.0426 17.7258 22.0474 17.9589 22.1428 18.931L22.2286 19.8222C22.3759 21.3388 22.4954 22.5754 22.4532 23.5173C22.4109 24.4773 22.1936 25.3974 21.4026 25.9988C20.596 26.6098 19.6577 26.5422 18.752 26.2814C17.8741 26.0302 16.7801 25.5266 15.4518 24.9144L14.6596 24.5497C13.7926 24.1512 13.6079 24.0872 13.434 24.0872C13.2601 24.0872 13.0753 24.1512 12.2083 24.5497L11.4174 24.9144C10.0878 25.5266 8.99379 26.0302 8.1159 26.2814C7.21024 26.541 6.27197 26.6098 5.46653 25.9988C4.67438 25.3974 4.45702 24.4773 4.41475 23.5185C4.37249 22.5766 4.49204 21.3388 4.63936 19.8234L4.7263 18.931C4.82049 17.9577 4.82532 17.7258 4.76253 17.5242C4.70215 17.3274 4.57174 17.1498 3.94743 16.4193L3.37384 15.7491C2.40418 14.614 1.60961 13.6842 1.1121 12.8944C0.598888 12.0805 0.268019 11.2087 0.562662 10.2608C0.860927 9.30316 1.63497 8.78995 2.5189 8.44097C3.37022 8.10527 4.54034 7.84082 5.96042 7.51961L6.0365 7.5027L6.8045 7.32882C7.72707 7.11991 7.91545 7.05712 8.06156 6.94602C8.21372 6.8313 8.33568 6.65017 8.81025 5.80005L9.24255 5.0236C9.97554 3.70737 10.5757 2.63264 11.1408 1.89362"
                      fill="#1D4ED8"
                    />
                  </svg>
                </button>
              ))}
            </div>

            {/* Review Text Area */}
            <div className="mb-8">
              <label className="block text-base font-semibold text-secondary mb-3">
                Write Your Review
              </label>
              <textarea
                value={review}
                onChange={(e) => setReview(e.target.value)}
                placeholder="Your review here..."
                className="w-full h-36 p-4 border border-[#D1D5DB] rounded-xl focus:border-transparent resize-none text-[#2A2A2A] placeholder-[#33323280] placeholder:font-poppins"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-4">
              <button
                onClick={handleSubmit}
                className="px-8 py-3 bg-primary text-white rounded-xl font-poppins font-medium hover:bg-[#2563EB] transition-colors"
              >
                Submit
              </button>
              <button
                onClick={handleLater}
                className="px-8 py-3 border border-primary text-[#374151] rounded-xl font-poppins font-medium hover:bg-[#F9FAFB] transition-colors"
              >
                May be Later
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
