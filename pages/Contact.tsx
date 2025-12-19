import React, { useState } from 'react';
import { Mail, Phone, MapPin, ChevronRight, ChevronLeft, Check, AlertCircle } from 'lucide-react';

const Contact = () => {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  // Form State
  const [formData, setFormData] = useState({
    // Page 1
    isExistingClient: '', 
    sin: '',
    dob: '',
    firstName: '',
    middleName: '',
    lastName: '',
    gender: '', 
    maritalStatus: '', 
    maritalStatusChanged: 'No',
    marriageDate: '',
    address1: '',
    address2: '',
    city: '',
    province: '',
    postalCode: '',
    residentProvince: 'Ontario',
    phone: '',
    email: '',
    
    // Page 2
    canadaStatus: 'Study Permit',
    hasChild: 'No',
    isFirstTimeFiling: 'No',
    entryDate: '',
    hasDisability: 'No',
    hasForeignProperty: 'No',
    hasInvestmentIncome: 'No',
    hasScholarship: 'No',
    otherIncomeType: 'Uber Driver (Cab)',

    // Page 3
    fhsa: 'No',
    rrsp: 'No',
    movingExpense: 'No',
    t2200: 'No',
    medicalExpense: 'No',
    professionalFees: 'No',
    unionDues: 'No',
    charityDonation: 'No'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      const newErrors = { ...errors };
      delete newErrors[name];
      setErrors(newErrors);
    }
  };

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (currentStep === 1) {
      if (!formData.isExistingClient) newErrors.isExistingClient = "Please select an option.";
      if (!formData.sin) newErrors.sin = "Social Insurance Number is required.";
      if (!formData.dob) newErrors.dob = "Date of Birth is required.";
      if (!formData.firstName) newErrors.firstName = "First Name is required.";
      if (!formData.lastName) newErrors.lastName = "Last Name is required.";
      if (!formData.gender) newErrors.gender = "Gender is required.";
      if (!formData.maritalStatus) newErrors.maritalStatus = "Marital Status is required.";
      
      if ((formData.maritalStatus === 'Married' || formData.maritalStatus === 'Common law') && !formData.marriageDate) {
        newErrors.marriageDate = "Marriage date is required for your status.";
      }
      
      if (!formData.address1) newErrors.address1 = "Primary Address is required.";
      if (!formData.city) newErrors.city = "City is required.";
      if (!formData.province) newErrors.province = "State/Province is required.";
      if (!formData.postalCode) newErrors.postalCode = "Zip/Postal code is required.";
      if (!formData.residentProvince) newErrors.residentProvince = "Province of Residence is required.";
      if (!formData.phone) newErrors.phone = "Phone Number is required.";
      if (!formData.email) newErrors.email = "Email Address is required.";
    } else if (currentStep === 2) {
      if (!formData.canadaStatus) newErrors.canadaStatus = "Current Status in Canada is required.";
      if (!formData.otherIncomeType) newErrors.otherIncomeType = "Income type is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep(prev => Math.min(prev + 1, 4));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    setStep(prev => Math.max(prev - 1, 1));
    setErrors({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep(step)) {
      // Constructing the email body with all form data
      const recipient = "asherali997@gmail.com";
      const sender = formData.email; // User's email as "from"
      const subject = `Tax Information Form 2024 - ${formData.firstName} ${formData.lastName}`;
      
      let body = `TAX INFORMATION FORM SUBMISSION - 2024\n`;
      body += `========================================\n\n`;
      body += `FROM: ${sender}\n`;
      body += `TO: ${recipient}\n\n`;
      
      // Grouping data for the email
      body += `PERSONAL DETAILS:\n`;
      body += `-----------------\n`;
      body += `Full Name: ${formData.firstName} ${formData.middleName ? formData.middleName + ' ' : ''}${formData.lastName}\n`;
      body += `SIN: ${formData.sin}\n`;
      body += `DOB: ${formData.dob}\n`;
      body += `Gender: ${formData.gender}\n`;
      body += `Marital Status: ${formData.maritalStatus}\n`;
      body += `Status Changed in 2024: ${formData.maritalStatusChanged}\n`;
      body += `Marriage Date: ${formData.marriageDate || 'N/A'}\n`;
      body += `Email: ${formData.email}\n`;
      body += `Phone: ${formData.phone}\n`;
      body += `Address: ${formData.address1}, ${formData.address2 ? formData.address2 + ', ' : ''}${formData.city}, ${formData.province}, ${formData.postalCode}\n\n`;
      
      body += `FILING & STATUS INFO:\n`;
      body += `---------------------\n`;
      body += `Status in Canada: ${formData.canadaStatus}\n`;
      body += `Has Child: ${formData.hasChild}\n`;
      body += `First Time Filing: ${formData.isFirstTimeFiling}\n`;
      body += `Entry Date: ${formData.entryDate || 'N/A'}\n`;
      body += `Disability: ${formData.hasDisability}\n`;
      body += `Foreign Property: ${formData.hasForeignProperty}\n`;
      body += `Investment Income: ${formData.hasInvestmentIncome}\n`;
      body += `Scholarship: ${formData.hasScholarship}\n`;
      body += `Other Income Type: ${formData.otherIncomeType}\n\n`;
      
      body += `DEDUCTIONS & CONTRIBUTIONS:\n`;
      body += `---------------------------\n`;
      body += `FHSA: ${formData.fhsa}\n`;
      body += `RRSP: ${formData.rrsp}\n`;
      body += `Moving Expense: ${formData.movingExpense}\n`;
      body += `T2200 (WFH): ${formData.t2200}\n`;
      body += `Medical Expense: ${formData.medicalExpense}\n`;
      body += `Professional Fees: ${formData.professionalFees}\n`;
      body += `Union Dues: ${formData.unionDues}\n`;
      body += `Charity Donation: ${formData.charityDonation}\n`;
      
      // Trigger the mailto link with user's email as sender
      const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;

      // Show success state on the UI
      setIsSubmitted(true);
    }
  };

  const contactCards = [
    {
      id: "01",
      icon: <MapPin size={32} className="text-[#0ea5e9]" />,
      title: "Our Address",
      content: ["204 Queen St S,", "Mississauga, ON L5M 1L3"]
    },
    {
      id: "02",
      icon: <Phone size={32} className="text-[#0ea5e9]" />,
      title: "Contact us",
      content: ["905-370-0360"]
    },
    {
      id: "03",
      icon: <Mail size={32} className="text-[#0ea5e9]" />,
      title: "Email us",
      content: ["info@taxpro360.ca"]
    }
  ];

  const renderStepIndicator = () => (
    <div className="flex items-center justify-start space-x-4 mb-12 text-base font-medium overflow-x-auto pb-2 scrollbar-hide">
      {[1, 2, 3, 4].map((num) => (
        <div key={num} className="flex items-center space-x-2 shrink-0">
          <div className={`w-7 h-7 rounded-full flex items-center justify-center border transition-colors ${
            step === num ? 'border-blue-400 text-blue-500 bg-white shadow-sm' : 'border-slate-300 text-slate-400 bg-slate-100'
          }`}>
            {num}
          </div>
          <span className={`${step === num ? 'text-blue-500 font-bold' : 'text-slate-500'}`}>Page {num}</span>
        </div>
      ))}
    </div>
  );

  const renderError = (fieldName: string) => {
    if (errors[fieldName]) {
      return (
        <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1 font-medium animate-fadeIn">
          <AlertCircle size={12} /> {errors[fieldName]}
        </p>
      );
    }
    return null;
  };

  const renderRadioGroup = (label: string, name: string, description?: string, requiredMark: boolean = false) => (
    <div className="space-y-2.5">
      <label className="block text-base font-bold text-slate-800">
        {label}{requiredMark && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="flex items-center space-x-8">
        <label className="flex items-center space-x-2.5 cursor-pointer group">
          <input 
            type="radio" 
            name={name} 
            value="Yes" 
            checked={(formData as any)[name] === 'Yes'} 
            onChange={handleChange}
            className="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-500 bg-white" 
          />
          <span className="text-base text-slate-700 group-hover:text-blue-600 transition-colors">Yes</span>
        </label>
        <label className="flex items-center space-x-2.5 cursor-pointer group">
          <input 
            type="radio" 
            name={name} 
            value="No" 
            checked={(formData as any)[name] === 'No'} 
            onChange={handleChange}
            className="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-500 bg-white" 
          />
          <span className="text-base text-slate-700 group-hover:text-blue-600 transition-colors">No</span>
        </label>
      </div>
      {renderError(name)}
      {description && <p className="text-xs italic text-slate-500">{description}</p>}
    </div>
  );

  const inputClass = (fieldName: string) => `w-full border ${errors[fieldName] ? 'border-red-300 ring-1 ring-red-100' : 'border-slate-300'} rounded-md px-3 py-2.5 text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white transition-all`;
  const selectClass = (fieldName: string) => `w-full border ${errors[fieldName] ? 'border-red-300 ring-1 ring-red-100' : 'border-slate-300'} rounded-md px-3 py-2.5 text-base focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white transition-all cursor-pointer`;

  return (
    <div className="font-sans text-slate-600 bg-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {contactCards.map((card) => (
            <div key={card.id} className="bg-white border border-slate-100 rounded-2xl p-8 relative overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col relative z-10">
                <div className="mb-4">{card.icon}</div>
                <h3 className="text-xl font-bold text-[#0f2a4a] mb-2">{card.title}</h3>
                <div className="text-slate-500 text-base">
                  {card.content.map((line, idx) => <p key={idx}>{line}</p>)}
                </div>
              </div>
              <div className="absolute top-4 right-6 text-7xl font-bold text-slate-50 pointer-events-none opacity-80 select-none">
                {card.id}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#f0f7ff] py-16 border-t border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[#0f172a]">Tax Information Form-2024</h2>
          </div>

          <div className="bg-white rounded-xl shadow-xl p-8 md:p-12 min-h-[600px] flex flex-col relative border border-white">
            {isSubmitted ? (
              <div className="flex-grow flex flex-col items-center justify-center text-center space-y-6">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <Check size={40} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-800">Ready to Send!</h3>
                  <p className="text-base text-slate-500 mt-2">Your email application has been opened in your mail app. Please click 'Send' in your mail program to finalize submission to <strong>asherali997@gmail.com</strong>.</p>
                </div>
                <button 
                  onClick={() => { setIsSubmitted(false); setStep(1); setErrors({}); setFormData(prev => ({...prev, isExistingClient: '', gender: '', maritalStatus: ''})); }}
                  className="px-8 py-3 bg-[#0f2a4a] text-white rounded font-bold hover:bg-blue-900 transition-colors shadow-md text-base"
                >
                  Submit Another Form
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex-grow flex flex-col">
                {renderStepIndicator()}

                {/* Step 1: Personal Details */}
                {step === 1 && (
                  <div className="space-y-7 animate-fadeIn">
                    {renderRadioGroup("Are you an Existing Client?", "isExistingClient", "Did you file last year tax with us(Vatsal)?", true)}
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2.5">
                        <label className="text-base font-bold text-slate-800">Social Insurance Number (SIN) <span className="text-red-500">*</span></label>
                        <input type="text" name="sin" value={formData.sin} onChange={handleChange} placeholder="324243242" className={inputClass('sin')} />
                        {renderError('sin')}
                        <p className="text-xs italic text-slate-500">Enter your 9 digit social insurance number without dashes or spaces.</p>
                      </div>
                      <div className="space-y-2.5">
                        <label className="text-base font-bold text-slate-800">Date of Birth <span className="text-red-500">*</span></label>
                        <input type="date" name="dob" value={formData.dob} onChange={handleChange} className={inputClass('dob')} />
                        {renderError('dob')}
                        <p className="text-xs italic text-slate-500">Enter your date of birth in the format: YYYY/MM/DD.</p>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <label className="text-base font-bold text-slate-800">Full Name <span className="text-red-500">*</span></label>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="space-y-1">
                          <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="FIRST" className={inputClass('firstName')} />
                          {renderError('firstName')}
                        </div>
                        <div className="space-y-1">
                          <input type="text" name="middleName" value={formData.middleName} onChange={handleChange} placeholder="Middle" className={inputClass('middleName')} />
                        </div>
                        <div className="space-y-1">
                          <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="LAST" className={inputClass('lastName')} />
                          {renderError('lastName')}
                        </div>
                      </div>
                      <p className="text-xs italic text-slate-500">Enter name as per SIN</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       <div className="space-y-2.5">
                          <label className="block text-base font-bold text-slate-800">Gender <span className="text-red-500">*</span></label>
                          <div className="flex items-center space-x-6">
                            {['Male', 'Female'].map(g => (
                              <label key={g} className="flex items-center space-x-2.5 cursor-pointer">
                                <input type="radio" name="gender" value={g} checked={formData.gender === g} onChange={handleChange} className="w-4 h-4 text-blue-600" />
                                <span className="text-base text-slate-700">{g}</span>
                              </label>
                            ))}
                          </div>
                          {renderError('gender')}
                       </div>
                       <div className="space-y-2.5">
                          <label className="block text-base font-bold text-slate-800">Marital Status on 31 Dec <span className="text-red-500">*</span></label>
                          <div className="flex flex-wrap gap-4">
                            {['Single', 'Married', 'Common law', 'Divorced', 'Separated'].map(status => (
                              <label key={status} className="flex items-center space-x-1.5 cursor-pointer">
                                <input type="radio" name="maritalStatus" value={status} checked={formData.maritalStatus === status} onChange={handleChange} className="w-3.5 h-3.5 text-blue-600" />
                                <span className="text-sm text-slate-700">{status}</span>
                              </label>
                            ))}
                          </div>
                          {renderError('maritalStatus')}
                       </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {renderRadioGroup("Did your Marital Status Changed in 2024", "maritalStatusChanged")}
                      <div className="space-y-2.5">
                        <label className="text-base font-bold text-slate-800">
                          Please write the Marriage date {(formData.maritalStatus === 'Married' || formData.maritalStatus === 'Common law') && <span className="text-red-500">*</span>}
                        </label>
                        <input type="date" name="marriageDate" value={formData.marriageDate} onChange={handleChange} className={inputClass('marriageDate')} />
                        {renderError('marriageDate')}
                        <p className="text-xs italic text-slate-500">Please enter date in the format YYYY/MM/DD.</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-base font-bold text-slate-800">Current Address <span className="text-red-500">*</span></label>
                      <input type="text" name="address1" value={formData.address1} onChange={handleChange} placeholder="House No. 2/A Street..." className={inputClass('address1') + " mb-2.5"} />
                      {renderError('address1')}
                      <input type="text" name="address2" value={formData.address2} onChange={handleChange} placeholder="Street name / Apartment..." className={inputClass('address2') + " mb-2.5"} />
                      <div className="grid grid-cols-3 gap-3">
                        <div><input type="text" name="city" value={formData.city} onChange={handleChange} placeholder="City" className={inputClass('city')} />{renderError('city')}</div>
                        <div><input type="text" name="province" value={formData.province} onChange={handleChange} placeholder="Province/State" className={inputClass('province')} />{renderError('province')}</div>
                        <div><input type="text" name="postalCode" value={formData.postalCode} onChange={handleChange} placeholder="Zip/Postal" className={inputClass('postalCode')} />{renderError('postalCode')}</div>
                      </div>
                      <p className="text-xs italic text-slate-500">Enter your full address including house number, street name, city, state and zip code.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="space-y-2.5">
                          <label className="text-base font-bold text-slate-800">Province of Resident on 31st December <span className="text-red-500">*</span></label>
                          <select name="residentProvince" value={formData.residentProvince} onChange={handleChange} className={selectClass('residentProvince')}>
                            {['Ontario', 'Alberta', 'British Columbia', 'Manitoba', 'New Brunswick', 'Nova Scotia', 'Quebec', 'Saskatchewan'].map(p => (
                              <option key={p} value={p}>{p}</option>
                            ))}
                          </select>
                          {renderError('residentProvince')}
                       </div>
                       <div className="space-y-2.5">
                          <label className="text-base font-bold text-slate-800">Phone Number <span className="text-red-500">*</span></label>
                          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="090078601" className={inputClass('phone')} />
                          {renderError('phone')}
                          <p className="text-xs italic text-slate-500">Enter your 10 digit phone number without dashes or spaces.</p>
                       </div>
                    </div>

                    <div className="space-y-2.5">
                      <label className="text-base font-bold text-slate-800">Email Address <span className="text-red-500">*</span></label>
                      <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="emailacme491@gmail.com" className={inputClass('email')} />
                      {renderError('email')}
                    </div>
                  </div>
                )}

                {/* Step 2: Canada Status & Filing info */}
                {step === 2 && (
                  <div className="space-y-9 animate-fadeIn">
                    <div className="space-y-2.5">
                      <label className="text-base font-bold text-slate-800">Current Status in Canada <span className="text-red-500">*</span></label>
                      <select name="canadaStatus" value={formData.canadaStatus} onChange={handleChange} className={selectClass('canadaStatus')}>
                        <option value="Study Permit">Study Permit</option>
                        <option value="Work Permit">Work Permit</option>
                        <option value="Permanent Resident">Permanent Resident</option>
                        <option value="Citizen">Citizen</option>
                      </select>
                      {renderError('canadaStatus')}
                    </div>

                    {renderRadioGroup("Do you have Child?", "hasChild")}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       {renderRadioGroup("Are you filling tax for first time?", "isFirstTimeFiling")}
                       <div className="space-y-2.5">
                        <label className="text-base font-bold text-slate-800">If yes, Please enter date of entry in Canada</label>
                        <input type="date" name="entryDate" value={formData.entryDate} onChange={handleChange} className={inputClass('entryDate')} />
                        <p className="text-xs italic text-slate-500">Enter Date in the format: YYYY/MM/DD.</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {renderRadioGroup("Disability", "hasDisability", "Are you claiming any disability?")}
                      {renderRadioGroup("Foreign Property", "hasForeignProperty", "Do you own foreign property (Investment, Rental property, Cash,etc..) more than $100k?")}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {renderRadioGroup("Investment Income", "hasInvestmentIncome", "Such as GIC Interest, stock, Mutual fund etc. Don't include TFSA/RESP")}
                      {renderRadioGroup("Scholarship", "hasScholarship")}
                    </div>

                    <div className="space-y-2.5">
                      <label className="text-base font-bold text-slate-800">Other income <span className="text-red-500">*</span></label>
                      <select name="otherIncomeType" value={formData.otherIncomeType} onChange={handleChange} className={selectClass('otherIncomeType')}>
                        <option value="Uber Driver (Cab)">Uber Driver (Cab)</option>
                        <option value="Food Delivery (Skip/UberEats)">Food Delivery (Skip/UberEats)</option>
                        <option value="Cleaning/Labor">Cleaning/Labor</option>
                        <option value="IT Consulting">IT Consulting</option>
                        <option value="Others">Others</option>
                      </select>
                      {renderError('otherIncomeType')}
                      <p className="text-xs italic text-slate-500">Did you earn any other income like Tips, Labor Work, Seasonal Work, Skip the dishes, Uber, Ubereats, Doordash, Instacart, etc.,?</p>
                    </div>
                  </div>
                )}

                {/* Step 3: Specific Deductions */}
                {step === 3 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-11 animate-fadeIn">
                    {renderRadioGroup("Did you Contribute in FHSA", "fhsa", "FHSA-First Home Saving Accounting")}
                    {renderRadioGroup("Did you Contribute in RRSP", "rrsp", "RRSP-Registered Retirement Saving Plan")}
                    {renderRadioGroup("Moving Expense", "movingExpense", "Did you Move Atleast 40KM to be closer to a New job/ New Business/To attend Full-Time Study?")}
                    {renderRadioGroup("Work from Home(T2200)", "t2200", "Did Your Employer provided T2200 Form for Work from Home")}
                    {renderRadioGroup("Medical Expense", "medicalExpense", "Not covered by OHIP or company Medical Insurance.")}
                    {renderRadioGroup("Professional Membership Fees", "professionalFees")}
                    {renderRadioGroup("Union Dues", "unionDues", "Not included in T4 Slips")}
                    {renderRadioGroup("Did you make any Donation to the Registered Charity", "charityDonation")}
                  </div>
                )}

                {/* Step 4: Submission */}
                {step === 4 && (
                  <div className="flex-grow flex flex-col items-center justify-center text-center space-y-8 animate-fadeIn">
                     <div className="max-w-md">
                        <h3 className="text-2xl font-bold text-[#0f172a] mb-4">Review & Submit</h3>
                        <p className="text-slate-500 text-base">
                          Please ensure all information provided is accurate according to your documents. Once you click submit, your email app will open to send your data to <strong>asherali997@gmail.com</strong>.
                        </p>
                     </div>
                     <div className="w-full max-w-lg border border-dashed border-slate-200 rounded-lg p-6 bg-slate-50 text-left">
                        <h4 className="font-bold text-slate-800 text-base mb-4 border-b pb-2">Summary</h4>
                        <div className="grid grid-cols-2 gap-y-3.5 text-sm">
                          <span className="text-slate-400">Full Name:</span> <span className="text-slate-700 font-medium uppercase">{formData.firstName} {formData.lastName}</span>
                          <span className="text-slate-400">Marital Status:</span> <span className="text-slate-700 font-medium">{formData.maritalStatus}</span>
                          <span className="text-slate-400">Canada Status:</span> <span className="text-slate-700 font-medium">{formData.canadaStatus}</span>
                          <span className="text-slate-400">Email:</span> <span className="text-slate-700 font-medium">{formData.email}</span>
                        </div>
                     </div>
                  </div>
                )}

                <div className="mt-auto pt-12 flex justify-start space-x-4">
                  {step > 1 && (
                    <button type="button" onClick={prevStep} className="px-8 py-2.5 border border-blue-600 text-blue-600 rounded font-bold hover:bg-blue-50 transition-all flex items-center gap-1 shadow-sm text-base">
                      <ChevronLeft size={18} /> Back
                    </button>
                  )}
                  {step < 4 ? (
                    <button type="button" onClick={nextStep} className="px-8 py-2.5 bg-[#0f2a4a] text-white rounded font-bold hover:bg-blue-900 transition-all flex items-center gap-1 shadow-md text-base">
                      Next <ChevronRight size={18} />
                    </button>
                  ) : (
                    <button type="submit" className="px-10 py-2.5 bg-[#0f2a4a] text-white rounded font-bold hover:bg-blue-900 transition-all shadow-md text-base">
                      Submit & Open Email
                    </button>
                  )}
                </div>
                
                <div className="absolute bottom-8 right-8 text-sm font-bold text-slate-400 select-none opacity-50">
                  {step}
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default Contact;