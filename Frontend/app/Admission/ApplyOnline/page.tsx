
'use client';

import { useState } from 'react';
import {
  User,
  Phone,
  Mail,
  School,
  MapPin,
} from 'lucide-react';

export default function ApplyOnlinePage() {
  const [formData, setFormData] = useState<any>({});
  const [error, setError] = useState('');

  const classAgeMap: any = {
    '3': 8,
    '4': 9,
    '5': 10,
    '6': 11,
    '7': 12,
    '8': 13,
    '9': 14,
    '10': 15,
    '11': 16,
    '12': 17,
  };

  // CALCULATE AGE
  const calculateAge = (dob: string) => {
    const birth = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birth.getFullYear();
    const month = today.getMonth() - birth.getMonth();

    if (
      month < 0 ||
      (month === 0 && today.getDate() < birth.getDate())
    ) {
      age--;
    }

    return age;
  };

  // HANDLE INPUT CHANGES
  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError('');
  };

  // SUBMIT DIRECTLY TO WHATSAPP
  const handleSubmit = (e: any) => {
    e.preventDefault();

    if (!formData.classApplying) {
      setError('Please select a class');
      return;
    }

    if (!formData.dob) {
      setError('Please select Date of Birth');
      return;
    }

    const age = calculateAge(formData.dob);
    const requiredAge = classAgeMap[formData.classApplying];

    if (age < 3) {
      setError('Minimum age must be 3 years');
      return;
    }

    if (requiredAge && age < requiredAge) {
      setError(
        `Minimum age for Class ${formData.classApplying} is ${requiredAge} years`
      );
      return;
    }

    const phoneNumber = '919996007479';

    const whatsappMessage = `
*WELCOME TO GURUKULAM THE SCHOOL*
*NEW ONLINE ADMISSION ENQUIRY*
*GURUKULAM THE SCHOOL*

━━━━━━━━━━━━━━━━━━

*PARENT / GUARDIAN DETAILS*

Parent Name: ${formData.parentName || ''}
Phone Number: ${formData.phone || ''}
Email Address: ${formData.email || ''}

━━━━━━━━━━━━━━━━━━

*STUDENT DETAILS*

Student Name: ${formData.studentName || ''}
Date of Birth: ${formData.dob || ''}
Class Applying For: ${formData.classApplying || ''}
Previous School: ${formData.previousSchool || 'Not provided'}

━━━━━━━━━━━━━━━━━━

*ADDRESS DETAILS*

City: ${formData.city || 'Not provided'}
State: ${formData.state || 'Not provided'}
Full Address: ${formData.address || 'Not provided'}

━━━━━━━━━━━━━━━━━━

*ADDITIONAL INFORMATION*

Message: ${formData.message || 'No additional message'}

━━━━━━━━━━━━━━━━━━

Please contact me regarding the admission process.

Thank you.
`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, '_blank');
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#eef5f1,#e4efe8,#f6faf7)] py-14 px-4 md:px-10">

      <div className="max-w-5xl mx-auto">

        {/* HEADER */}

        <div className="text-center mb-10">

          <h1 className="text-4xl md:text-5xl font-bold text-[#156445]">
            Apply Online
          </h1>

          <p className="text-gray-600 mt-3 text-lg">
            Start your child’s journey with
            <span className="font-semibold text-[#156445]">
              {' '}Gurukulam The School
            </span>
          </p>

        </div>

        {/* APPLICATION FORM */}

        <form
          onSubmit={handleSubmit}
          className="bg-white/90 backdrop-blur-md shadow-2xl rounded-3xl p-6 md:p-10 space-y-10 border border-[#156445]/20"
        >

          {/* PARENT DETAILS */}

          <div>

            <h2 className="section-title">
              Parent / Guardian Details
            </h2>

            <div className="grid md:grid-cols-2 gap-5">

              <div className="input-group">
                <User size={18} />

                <input
                  name="parentName"
                  placeholder="Full Name*"
                  value={formData.parentName || ''}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <Phone size={18} />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number*"
                  value={formData.phone || ''}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group md:col-span-2">
                <Mail size={18} />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address*"
                  value={formData.email || ''}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>
          </div>

          {/* STUDENT DETAILS */}

          <div>

            <h2 className="section-title">
              Student Details
            </h2>

            <div className="grid md:grid-cols-2 gap-5">

              <div className="input-group">
                <User size={18} />

                <input
                  name="studentName"
                  placeholder="Student Name*"
                  value={formData.studentName || ''}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
  <label className="dob-label">DOB</label>

  <input
    type="date"
    name="dob"
    value={formData.dob || ''}
    onChange={handleChange}
    required
  />
</div>

              <div className="input-group">
                <School size={18} />

                <select
                  name="classApplying"
                  value={formData.classApplying || ''}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Class*</option>

                  {[
                    '3',
                    '4',
                    '5',
                    '6',
                    '7',
                    '8',
                    '9',
                    '10',
                    '11',
                    '12',
                  ].map((cls, i) => (
                    <option key={i} value={cls}>
                      {cls}
                    </option>
                  ))}

                </select>
              </div>

              <div className="input-group">
                <School size={18} />

                <input
                  name="previousSchool"
                  placeholder="Previous School Name"
                  value={formData.previousSchool || ''}
                  onChange={handleChange}
                />
              </div>

            </div>
          </div>

          {/* ADDRESS DETAILS */}

          <div>

            <h2 className="section-title">
              Address Details
            </h2>

            <div className="grid md:grid-cols-2 gap-5">

              <div className="input-group">
                <MapPin size={18} />

                <input
                  name="city"
                  placeholder="City"
                  value={formData.city || ''}
                  onChange={handleChange}
                />
              </div>

              <div className="input-group">
                <MapPin size={18} />

                <input
                  name="state"
                  placeholder="State"
                  value={formData.state || ''}
                  onChange={handleChange}
                />
              </div>

              <textarea
                name="address"
                placeholder="Full Address"
                value={formData.address || ''}
                onChange={handleChange}
                className="textarea md:col-span-2"
              />

            </div>
          </div>

          {/* ADDITIONAL INFORMATION */}

          <div>

            <h2 className="section-title">
              Additional Information
            </h2>

            <textarea
              name="message"
              placeholder="Message / Query"
              value={formData.message || ''}
              onChange={handleChange}
              className="textarea"
            />

          </div>

          {/* ERROR MESSAGE */}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-4 font-medium">
              {error}
            </div>
          )}

          {/* SUBMIT BUTTON */}

          <button
            type="submit"
            className="submit-btn"
          >
            Submit Application
          </button>

        </form>

        {/* FOOTER */}

        <div className="text-center mt-10 text-gray-700">

          <p className="font-semibold text-[#156445]">
            Need Help?
          </p>

          <p>
            📞 9996009098 | 9996007479
          </p>

          <p>
            📍 Rewari, Haryana
          </p>

          <p className="text-red-600 font-semibold mt-2">
            Limited Seats Available – Apply Now!
          </p>

        </div>

      </div>

      {/* STYLES */}

      <style jsx>{`

        .section-title {
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 12px;
          color: #156445;
        }

        .input-group {
          display: flex;
          align-items: center;
          gap: 10px;
          border: 1.5px solid #d1d5db;
          padding: 12px 14px;
          border-radius: 12px;
          background: #ffffff;
          transition: 0.25s;
        }

        .input-group svg {
          color: #156445;
          min-width: 18px;
        }

        .input-group input {
          width: 100%;
          outline: none;
          background: transparent;
          color: #1f2937;
          font-weight: 500;
        }

        .input-group input::placeholder {
          color: #6b7280;
          opacity: 1;
        }

        .input-group select {
          width: 100%;
          outline: none;
          background: transparent;
          color: #1f2937;
          font-weight: 500;
        }

        .input-group:focus-within {
          border-color: #156445;
          box-shadow: 0 0 0 2px rgba(21, 100, 69, 0.15);
        }

        .textarea {
          width: 100%;
          padding: 12px;
          border-radius: 12px;
          border: 1.5px solid #d1d5db;
          height: 110px;
          color: #1f2937;
          font-weight: 500;
          background: white;
        }

        .textarea::placeholder {
          color: #6b7280;
        }

        .textarea:focus {
          border-color: #156445;
          box-shadow: 0 0 0 2px rgba(21, 100, 69, 0.15);
          outline: none;
        }

        .submit-btn {
          width: 100%;
          padding: 14px;
          border-radius: 12px;
          background: linear-gradient(135deg,#156445,#0D6453);
          color: white;
          font-weight: 600;
          font-size: 16px;
          transition: 0.3s;
          cursor: pointer;
        }

        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.1);
        }
          .dob-label {
  color: #6b7280;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
}

      `}</style>

    </div>
  );
}
