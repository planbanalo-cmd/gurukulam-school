'use client';
import Image from "next/image";
import { useState, useEffect } from 'react';
import { ChevronDown, ChevronRight, Mail, Phone, Menu, X } from 'lucide-react';
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [aboutOpen, setAboutOpen] = useState(false);
    const [admissionOpen, setAdmissionOpen] = useState(false);
    const [acadamicOpen, setAcadamicOpen] = useState(false);
    const [hostelOpen, setHostelOpen] = useState(false);
    const [eventsOpen, setEventsOpen] = useState(false);
    const [galleryOpen, setGalleryOpen] = useState(false);
    const [achivementOpen, setAchivementOpen] = useState(false);
    const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (token) {
            setIsAdminLoggedIn(true);
        }
    }, []);

    const handleMobileNav = () => {
        setMobileMenuOpen(false);
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };


const router = useRouter();

const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");

    setIsAdminLoggedIn(false);

    window.location.href = "/";
};

    return (

        <>

            {/* Top Bar */}
           
<div
  className="sticky top-0 z-40 relative
  bg-[linear-gradient(120deg,#F5F1E8_0%,#eef5f1_40%,#f9f7f2_70%,#F5F1E8_100%)]
  backdrop-blur-md border-b border-[#7B9B68]/20 overflow-hidden"
>
  {/* 🌟 Glow Background */}
  <div className="absolute inset-0 pointer-events-none">
    <div
      className="absolute top-0 left-1/4 w-[300px] h-[300px]
      bg-[#156445]/10 blur-3xl rounded-full"
    ></div>

    <div
      className="absolute bottom-0 right-1/4 w-[250px] h-[250px]
      bg-[#E4CC6F]/10 blur-3xl rounded-full"
    ></div>
  </div>

  {/* Main Header */}
  <div
    className="relative w-full flex flex-col gap-3 sm:gap-4
    lg:flex-row items-center justify-between
    py-2 sm:py-3 lg:py-4 px-3 sm:px-4 lg:px-6"
  >

    {/* Logo + Title */}
    <div
      className="flex items-center gap-2 sm:gap-3
      w-full lg:w-auto justify-between lg:justify-start"
    >
      <div className="flex items-center gap-2 sm:gap-3">

        {/* Clickable Logo - Homepage */}
        <Link href="/" className="shrink-0">
          <div
            className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20
            lg:w-24 lg:h-24 rounded-full overflow-hidden
            border border-[#7B9B68]/30 shadow-sm
            hover:scale-105 transition-transform duration-300"
          >
            <Image
              src="/images/Gurukulamlogo.jpeg"
              alt="Gurukulam The School Logo"
              width={100}
              height={100}
              className="w-full h-full object-cover"
            />
          </div>
        </Link>

        {/* School Title */}
        <div className="flex flex-col">
          <h1
            className="text-sm sm:text-base md:text-xl lg:text-3xl
            font-extrabold leading-tight
            bg-gradient-to-r from-[#156445] via-[#0D6453] to-[#296236]
            bg-clip-text text-transparent"
          >
            GURUKULAM <span className="hidden sm:inline">THE SCHOOL</span>
          </h1>

          <p
            className="text-xs sm:text-sm md:text-base lg:text-lg
            font-semibold text-[#156445]/90"
          >
            CREATING EXCELLENCE TOGETHER
          </p>
        </div>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="lg:hidden p-2 rounded-md bg-[#E4CC6F]
        hover:bg-[#CFAF5C] shadow transition"
        aria-label="Toggle mobile menu"
      >
        {mobileMenuOpen ? (
          <X className="w-5 h-5 text-[#0D6453]" />
        ) : (
          <Menu className="w-5 h-5 text-[#0D6453]" />
        )}
      </button>
    </div>

    {/* Contact Section */}
    <div className="flex items-center gap-3 sm:gap-4 w-full lg:w-auto">

      {/* Phone Icon */}
      <div
        className="p-2.5 sm:p-3 rounded-full
        bg-[linear-gradient(135deg,#eef5f1,#f5f1e8)]
        border border-[#7B9B68]/20 shadow-inner
        animate-[callPulse_2s_infinite] sm:animate-none"
      >
        <Phone className="w-6 h-6 sm:w-7 sm:h-7 text-[#156445]" />
      </div>

      {/* Contact Numbers */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">

        <a
          href="tel:9996007479"
          className="text-[#156445] font-semibold
          text-sm sm:text-base md:text-lg hover:underline"
        >
          9996007479
        </a>

        <span className="hidden sm:inline text-gray-400">|</span>

        <a
          href="tel:9996009098"
          className="text-[#156445] font-semibold
          text-sm sm:text-base md:text-lg hover:underline"
        >
          9996009098
        </a>

      </div>
    </div>

    {/* Desktop Buttons */}
    <div className="hidden lg:flex items-center gap-3">

      {/* Hostel Button */}
      <Link
        href="/Boarding/Welcome"
        className="relative inline-flex items-center justify-center
        overflow-hidden rounded-lg
        bg-gradient-to-r from-[#E4CC6F] via-[#DCC15F] to-[#CFAF5C]
        text-[#0D6453] px-6 py-2.5
        font-extrabold text-sm xl:text-base tracking-wide
        border border-[#156445]/30
        shadow-md hover:shadow-lg
        transition-all duration-300 hover:scale-105"
      >
        HOSTEL Available
      </Link>

      {/* Admission Open Button */}
      <Link
        href="/Admission/ApplyOnline"
        className="relative inline-flex items-center justify-center
        overflow-hidden rounded-lg
        bg-gradient-to-r from-[#156445] via-[#0D6453] to-[#296236]
        text-white px-6 py-2.5
        font-extrabold text-sm xl:text-base tracking-wide
        border border-[#E4CC6F]/70
        shadow-[0_0_10px_rgba(21,100,69,0.7),0_0_25px_rgba(21,100,69,0.5)]
        hover:shadow-[0_0_15px_rgba(228,204,111,0.9),0_0_35px_rgba(21,100,69,0.8)]
        transition-all duration-300 hover:scale-105
        animate-[admissionGlow_2s_ease-in-out_infinite]
        group"
      >
        {/* Pulsing Background */}
        <span className="absolute inset-0 bg-white/10 animate-pulse"></span>

        {/* Shine Effect */}
        <span
          className="absolute inset-0
          bg-gradient-to-r from-transparent via-white/30 to-transparent
          -translate-x-full group-hover:translate-x-full
          transition-transform duration-1000"
        ></span>

        {/* Button Content */}
        <span className="relative z-10 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#E4CC6F] animate-ping"></span>
          ADMISSION OPEN
        </span>
      </Link>

    </div>
  </div>

  {/* Mobile Buttons */}
  <div className="lg:hidden px-3 sm:px-4 pb-3 relative flex gap-2">

    {/* Mobile Hostel Button */}
    <Link
      href="/Boarding/Welcome"
      className="flex-1 relative flex items-center justify-center
      overflow-hidden
      bg-gradient-to-r from-[#E4CC6F] via-[#DCC15F] to-[#CFAF5C]
      text-[#0D6453] px-3 py-2.5 rounded-lg
      font-extrabold text-sm
      border border-[#156445]/30 shadow-md
      active:scale-95 hover:shadow-lg
      transition-all duration-300"
    >
      HOSTEL Available
    </Link>

    {/* Mobile Admission Button */}
    <Link
      href="/Admission/ApplyOnline"
      className="flex-[2] relative flex items-center justify-center
      overflow-hidden
      bg-gradient-to-r from-[#156445] via-[#0D6453] to-[#296236]
      text-white px-3 py-2.5 rounded-lg
      font-extrabold text-sm
      border border-[#E4CC6F]/70 shadow-md
      active:scale-95 transition-all duration-300
      animate-[admissionGlow_2s_ease-in-out_infinite]
      group"
    >
      {/* Background Pulse */}
      <span className="absolute inset-0 bg-white/10 animate-pulse"></span>

      {/* Shine Effect */}
      <span
        className="absolute inset-0
        bg-gradient-to-r from-transparent via-white/20 to-transparent
        -translate-x-full group-hover:translate-x-full
        transition-transform duration-700"
      ></span>

      {/* Button Text */}
      <span className="relative z-10 flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-[#E4CC6F] animate-ping"></span>
        ADMISSION OPEN
      </span>
    </Link>

  </div>
</div>


            {/* Navigation Menu */}
            <nav className="sticky top-auto lg:sticky z-30" style={{ backgroundColor: '#156445' }}>
                <div className="w-full">
                    {/* Desktop Menu - hidden below lg */}
                    <ul className="hidden lg:flex justify-center items-center gap-1 xl:gap-4 text-xs xl:text-base px-4 xl:px-6 py-3 flex-wrap">
                        <Link href="/">  <li className="text-white cursor-pointer px-1 xl:px-2 py-2 rounded transition duration-200 hover:scale-105 whitespace-nowrap text-xs xl:text-base hover-nav-item" style={{ backgroundColor: 'transparent' }}>HOME</li></Link>

                        {/* About Dropdown */}
                        <li className="relative group text-white cursor-pointer px-1 xl:px-2 py-2 rounded transition duration-200 hover:scale-105 whitespace-nowrap hover-nav-item">
                            <div className="flex items-center gap-1" style={{ color: 'inherit' }}>
                                <span className="text-xs xl:text-base">ABOUT US</span>
                                <ChevronDown className="w-3 h-3 xl:w-4 xl:h-4" />
                            </div>
                            <ul className="absolute left-0 top-full mt-0 hidden group-hover:block bg-white text-black shadow-lg rounded w-40 xl:w-48 z-50 text-xs xl:text-sm">
                                <Link href="/About/History&Foundation"><li className="px-3 xl:px-4 py-2 border-b text-xs xl:text-sm cursor-pointer hover-dropdown-item">History & Foundation</li></Link>
                                <Link href="/About/Vision&Mission"><li className="px-3 xl:px-4 py-2 border-b text-xs xl:text-sm cursor-pointer hover-dropdown-item">Our Vision & Mission</li></Link>
                                <Link href="/About/Infrastructure"><li className="px-3 xl:px-4 py-2 border-b cursor-pointer hover-dropdown-item">Infrastructure</li></Link>
                                <Link href="/About/Leadership&Management"><li className="px-3 xl:px-4 py-2 border-b text-xs xl:text-sm cursor-pointer hover-dropdown-item">Leadership & Management</li></Link>
                                <Link href="/About/Privacy&Policy"><li className="px-3 xl:px-4 py-2 border-b text-xs xl:text-sm cursor-pointer hover-dropdown-item">Privacy Policy</li></Link>
                                <Link href="/About/Documents"><li className="px-3 xl:px-4 py-2 border-b text-xs xl:text-sm cursor-pointer hover-dropdown-item">Documents</li></Link>
                            </ul>
                        </li>

                        {/* Admissions Dropdown */}
                        <li className="relative group text-white cursor-pointer px-1 xl:px-2 py-2 rounded transition duration-200 hover:scale-105 whitespace-nowrap hover-nav-item">
                            <div className="flex items-center gap-1">
                                <span className="text-xs xl:text-base">ADMISSIONS</span>
                                <ChevronDown className="w-3 h-3 xl:w-4 xl:h-4" />
                            </div>
                            <ul className="absolute left-0 top-full mt-0 hidden group-hover:block bg-white text-black shadow-lg rounded w-40 xl:w-48 z-50 text-xs xl:text-sm">
                                <li className="px-3 xl:px-4 py-2 border-b cursor-pointer hover-dropdown-item">E-Prospectus</li>
                                <Link href="/Admission/Aptitude"><li className="px-3 xl:px-4 py-2 border-b cursor-pointer hover-dropdown-item">Aptitude Test</li></Link>
                                <Link href="/Admission/Fees"> <li className="px-3 xl:px-4 py-2 border-b cursor-pointer hover-dropdown-item">Fee Structure</li></Link>
                                <Link href="/Admission/Admission&FeePolicy">  <li className="px-3 xl:px-4 py-2 border-b cursor-pointer hover-dropdown-item">Admission & Fee Policy</li></Link>
                                <Link href="/Admission/Eligibility&Criteria"><li className="px-3 xl:px-4 py-2 border-b cursor-pointer hover-dropdown-item">Eligibility Criteria</li></Link>
                                <Link href="/Admission/ApplyOnline"><li className="px-3 xl:px-4 py-2 cursor-pointer hover-dropdown-item">Apply Online</li></Link>
                            </ul>
                        </li>

                        {/* Acadamics Dropdown */}
                        <li className="relative group text-white cursor-pointer px-1 xl:px-2 py-2 rounded transition duration-200 hover:scale-105 whitespace-nowrap hover-nav-item">
                            <div className="flex items-center gap-1">
                                <span className="text-xs xl:text-base">ACADAMICS</span>
                                <ChevronDown className="w-3 h-3 xl:w-4 xl:h-4" />
                            </div>
                            <ul className="absolute left-0 top-full mt-0 hidden group-hover:block bg-white text-black shadow-lg rounded w-40 xl:w-48 z-50 text-xs xl:text-sm">
                                <Link href="/Academic/Curriculum"><li className="px-3 xl:px-4 py-2 border-b cursor-pointer hover-dropdown-item">Curriculum</li></Link>

                                <Link href="/Academic/Faculty"><li className="px-3 xl:px-4 py-2 border-b cursor-pointer hover-dropdown-item">Faculty</li></Link>

                            </ul>
                        </li>
                        <li className="relative group text-white cursor-pointer px-1 xl:px-2 py-2 rounded transition duration-200 hover:scale-105 whitespace-nowrap hover-nav-item">
                            <div className="flex items-center gap-1">
                                <span className="text-xs xl:text-base">ACHIVEMENTS</span>
                                <ChevronDown className="w-3 h-3 xl:w-4 xl:h-4" />
                            </div>
                            <ul className="absolute left-0 top-full mt-0 hidden group-hover:block bg-white text-black shadow-lg rounded w-40 xl:w-48 z-50 text-xs xl:text-sm">
                                <Link href="/Achivements/Awards&Certification"><li className="px-3 xl:px-4 py-2 border-b cursor-pointer hover-dropdown-item">Awards & Certification</li></Link>
                                <Link href="/Achivements/Success-Stories"><li className="px-3 xl:px-4 py-2 border-b cursor-pointer hover-dropdown-item">Success Stories</li></Link>

                            </ul>
                        </li>

                        {/* Hostel Dropdown */}
                        <li className="relative group text-white cursor-pointer px-1 xl:px-2 py-2 rounded transition duration-200 hover:scale-105 whitespace-nowrap hover-nav-item">
                            <div className="flex items-center gap-1">
                                <span className="text-xs xl:text-base">HOSTEL</span>
                                <ChevronDown className="w-3 h-3 xl:w-4 xl:h-4" />
                            </div>
                            <ul className="absolute left-0 top-full mt-0 hidden group-hover:block bg-white text-black shadow-lg rounded w-40 xl:w-48 z-50 text-xs xl:text-sm">
                                <Link href="/Boarding/Welcome"><li className="px-3 xl:px-4 py-2 border-b cursor-pointer hover-dropdown-item">Welcome</li></Link>
                                <Link href="/Boarding/Room-Allocation"><li className="px-3 xl:px-4 py-2 border-b cursor-pointer hover-dropdown-item">Room Allocation</li></Link>
                                <Link href="/Boarding/Academic-Support"><li className="px-3 xl:px-4 py-2 border-b cursor-pointer hover-dropdown-item">Academic Support</li></Link>
                                <Link href="/Boarding/Daily-Schedule"><li className="px-3 xl:px-4 py-2 border-b cursor-pointer hover-dropdown-item">Daily Schedule</li></Link>

                            </ul>
                        </li>

                        {/* Events Dropdown */}
                        <li className="relative group text-white cursor-pointer px-1 xl:px-2 py-2 rounded transition duration-200 hover:scale-105 whitespace-nowrap hover-nav-item">
                            <div className="flex items-center gap-1">
                                <span className="text-xs xl:text-base">EVENTS</span>
                                <ChevronDown className="w-3 h-3 xl:w-4 xl:h-4" />
                            </div>
                            <ul className="absolute left-0 top-full mt-0 hidden group-hover:block bg-white text-black shadow-lg rounded w-40 xl:w-48 z-50 text-xs xl:text-sm">
                                <Link href="/Events/Circulars"><li className="px-3 xl:px-4 py-2 border-b cursor-pointer hover-dropdown-item">Circulars</li></Link>
                                <Link href="/Events/Newsletter"><li className="px-3 xl:px-4 py-2 border-b cursor-pointer hover-dropdown-item">Newsletter</li></Link>
                                <Link href="/Events/Magazine"><li className="px-3 xl:px-4 py-2 cursor-pointer hover-dropdown-item">Magazine</li></Link>
                            </ul>
                        </li>
                        <li className="relative group text-white cursor-pointer px-1 xl:px-2 py-2 rounded transition duration-200 hover:scale-105 whitespace-nowrap hover-nav-item">
                            <div className="flex items-center gap-1">
                                <span className="text-xs xl:text-base">GALLERY</span>
                                <ChevronDown className="w-3 h-3 xl:w-4 xl:h-4" />
                            </div>
                            <ul className="absolute left-0 top-full mt-0 hidden group-hover:block bg-white text-black shadow-lg rounded w-40 xl:w-48 z-50 text-xs xl:text-sm">
                                <Link href="/Gallery/Photos"><li className="px-3 xl:px-4 py-2 border-b cursor-pointer hover-dropdown-item">Photos</li></Link>
                                <Link href="/Gallery/Videos"><li className="px-3 xl:px-4 py-2 border-b cursor-pointer hover-dropdown-item">Videos</li></Link>
                            </ul>
                        </li>


                        <Link href="/Contact"><li className="text-white cursor-pointer px-1 xl:px-2 py-2 rounded transition duration-200 hover:scale-105 whitespace-nowrap text-xs xl:text-base hover-nav-item">CONTACT</li></Link>
                        {isAdminLoggedIn ? (
                            <div className="flex items-center gap-3">

                                <Link href="/admin/dashboard">
                                    <li
                                        className="
          relative overflow-hidden
          bg-gradient-to-r from-[#156445] to-[#0D6453]
          text-white
          font-bold
          px-4 xl:px-5
          py-2
          rounded-full
          shadow-lg
          hover:scale-105
          transition-all duration-300
          whitespace-nowrap
          text-xs xl:text-sm
        "
                                    >
                                        DASHBOARD
                                    </li>
                                </Link>

                               

                            </div>
                        ) : (
                            <Link href="/admin/login">
                                <li
                                    className="
        relative overflow-hidden
        bg-gradient-to-r from-[#E4CC6F] to-[#d6b955]
        text-[#0D6453]
        font-bold
        px-4 xl:px-5
        py-2
        rounded-full
        shadow-lg
        border border-white/20
        hover:scale-105
        hover:shadow-2xl
        transition-all duration-300
        whitespace-nowrap
        text-xs xl:text-sm
        group
      "
                                >
                                    <span className="relative z-10">
                                        ADMIN LOGIN
                                    </span>

                                    <span
                                        className="
          absolute inset-0
          bg-gradient-to-r from-transparent via-white/40 to-transparent
          translate-x-[-120%]
          group-hover:translate-x-[120%]
          transition duration-1000
        "
                                    ></span>
                                </li>
                            </Link>
                        )}
                    </ul>

                    {/* Mobile Menu */}
                    {mobileMenuOpen && (
                        <div className="lg:hidden bg-white border-t max-h-[calc(100vh-200px)] overflow-y-auto">
                            <ul className="flex flex-col gap-0 px-3 sm:px-4 py-2 text-sm text-black">
                                <li className="py-3 border-b text-black cursor-pointer hover:mobile-item"><Link href="/">HOME</Link></li>

                                {/* Mobile About */}
                                <li className="py-3 border-b text-black">
                                    <button
                                        onClick={() => setAboutOpen(!aboutOpen)}
                                        className="w-full flex justify-between items-center text-black hover:mobile-item"
                                    >
                                        <span>ABOUT US</span>
                                        <ChevronDown className={`w-4 h-4 transition-transform ${aboutOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                    {aboutOpen && (
                                        <ul className="pl-4 mt-2 flex flex-col gap-2 text-xs sm:text-sm text-black">
                                            <Link href="/About/History&Foundation" onClick={handleMobileNav}><li className="py-1 text-black hover:mobile-item">History & Foundation</li></Link>
                                            <Link href="/About/Vision&Mission" onClick={handleMobileNav}><li className="py-1 text-black hover:mobile-item">Our Vision & Mission</li></Link>
                                            <Link href="/About/Infrastructure" onClick={handleMobileNav}><li className="py-1 text-black hover:mobile-item">Infrastructure</li></Link>
                                            <Link href="/About/Leadership&Management" onClick={handleMobileNav}><li className="py-1 text-black hover:mobile-item">Leadership & Management</li></Link>
                                            <Link href="/About/Privacy&Policy" onClick={handleMobileNav}><li className="py-1 text-black hover:mobile-item">Privacy Policy</li></Link>
                                            <Link href="/About/Documents" onClick={handleMobileNav}><li className="py-1 text-black hover:mobile-item">Documents</li></Link>

                                        </ul>
                                    )}
                                </li>

                                {/* Mobile Admissions */}
                                <li className="py-3 border-b text-black">
                                    <button
                                        onClick={() => setAdmissionOpen(!admissionOpen)}
                                        className="w-full flex justify-between items-center text-black hover:mobile-item"
                                    >
                                        <span>ADMISSIONS</span>
                                        <ChevronDown className={`w-4 h-4 transition-transform ${admissionOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                    {admissionOpen && (
                                        <ul className="pl-4 mt-2 flex flex-col gap-2 text-xs sm:text-sm text-black">
                                            <Link href="/Admission/E-Prospectus" onClick={handleMobileNav}><li className="py-1 text-black hover:mobile-item">E-Prospectus</li></Link>
                                            <Link href="/Admission/Aptitude" onClick={handleMobileNav}><li className="py-1 text-black hover:mobile-item">Aptitude Test</li></Link>
                                            <Link href="/Admission/Fees" onClick={handleMobileNav}><li className="py-1 text-black hover:mobile-item">Fee Structure</li></Link>
                                            <Link href="/Admission/Admission&FeePolicy" onClick={handleMobileNav}><li className="py-1 text-black hover:mobile-item">Admission & Fee Policy</li></Link>
                                            <Link href="/Admission/Eligibility&Criteria" onClick={handleMobileNav}><li className="py-1 text-black hover:mobile-item">Eligibility Criteria</li></Link>
                                            <Link href="/Admission/ApplyOnline" onClick={handleMobileNav}><li className="py-1 text-black hover:mobile-item">Apply Online</li></Link>
                                        </ul>
                                    )}
                                </li>

                                {/* Mobile Discover */}
                                <li className="py-3 border-b text-black">
                                    <button
                                        onClick={() => setAcadamicOpen(!acadamicOpen)}
                                        className="w-full flex justify-between items-center text-black hover-mobile-button"
                                    >
                                        <span>ACADEMIC</span>
                                        <ChevronDown className={`w-4 h-4 transition-transform ${acadamicOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                    {acadamicOpen && (
                                        <ul className="pl-4 mt-2 flex flex-col gap-2 text-xs sm:text-sm text-black">
                                            <Link href="/Academic/Curriculum" onClick={handleMobileNav}><li className="py-1 text-black hover-mobile-dropdown">Curriculum</li></Link>
                                            <Link href="/Academic/Faculty" onClick={handleMobileNav}><li className="py-1 text-black hover-mobile-dropdown">Faculty</li></Link>


                                        </ul>
                                    )}
                                </li>
                                <li className="py-3 border-b text-black">
                                    <button
                                        onClick={() => setAchivementOpen(!achivementOpen)}
                                        className="w-full flex justify-between items-center text-black hover-mobile-button"
                                    >
                                        <span>ACHIVEMENTS</span>
                                        <ChevronDown className={`w-4 h-4 transition-transform ${achivementOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                    {achivementOpen && (
                                        <ul className="pl-4 mt-2 flex flex-col gap-2 text-xs sm:text-sm text-black">
                                            <Link href="/Achivements/Awards&Certification" onClick={handleMobileNav}><li className="py-1 text-black hover-mobile-dropdown">Awards & Certification</li></Link>
                                            <Link href="/Achivements/Success-Stories" onClick={handleMobileNav}><li className="py-1 text-black hover-mobile-dropdown">Success Stories</li></Link>
                                        </ul>
                                    )}
                                </li>



                                {/* Mobile Hostel */}
                                <li className="py-3 border-b text-black">
                                    <button
                                        onClick={() => setHostelOpen(!hostelOpen)}
                                        className="w-full flex justify-between items-center text-black hover-mobile-button"
                                    >
                                        <span>HOSTEL</span>
                                        <ChevronDown className={`w-4 h-4 transition-transform ${hostelOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                    {hostelOpen && (
                                        <ul className="pl-4 mt-2 flex flex-col gap-2 text-xs sm:text-sm text-black">
                                            <Link href="/Boarding/Welcome" onClick={handleMobileNav}><li className="py-1 text-black hover-mobile-dropdown">Welcome</li></Link>
                                            <Link href="/Boarding/Room-Allocation" onClick={handleMobileNav}><li className="py-1 text-black hover-mobile-dropdown">Room Allocation</li></Link>
                                            <Link href="/Boarding/Academic-Support" onClick={handleMobileNav}><li className="py-1 text-black hover-mobile-dropdown">Academic Support</li></Link>
                                            <Link href="/Boarding/Daily-Schedule" onClick={handleMobileNav}><li className="py-1 text-black hover-mobile-dropdown">Daily Schedule</li></Link>



                                        </ul>
                                    )}
                                </li>

                                {/* Mobile Events */}
                                <li className="py-3 border-b text-black">
                                    <button
                                        onClick={() => setEventsOpen(!eventsOpen)}
                                        className="w-full flex justify-between items-center text-black hover-mobile-button"
                                    >
                                        <span>EVENTS</span>
                                        <ChevronDown className={`w-4 h-4 transition-transform ${eventsOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                    {eventsOpen && (
                                        <ul className="pl-4 mt-2 flex flex-col gap-2 text-xs sm:text-sm text-black">
                                            <Link href="/Events/Circulars" onClick={handleMobileNav}><li className="py-1 text-black hover-mobile-dropdown">Circulars</li></Link>
                                            <Link href="/Events/Newsletter" onClick={handleMobileNav}><li className="py-1 text-black hover-mobile-dropdown">Newsletter</li></Link>
                                            <Link href="/Events/Magazine" onClick={handleMobileNav}><li className="py-1 text-black hover-mobile-dropdown">Magazine</li></Link>
                                        </ul>
                                    )}
                                </li>
                                <li className="py-3 border-b text-black">
                                    <button
                                        onClick={() => setGalleryOpen(!galleryOpen)}
                                        className="w-full flex justify-between items-center text-black hover-mobile-button"
                                    >
                                        <span>GALLERY</span>
                                        <ChevronDown className={`w-4 h-4 transition-transform ${galleryOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                    {galleryOpen && (
                                        <ul className="pl-4 mt-2 flex flex-col gap-2 text-xs sm:text-sm text-black">
                                            <Link href="/Gallery/Photos" onClick={handleMobileNav}><li className="py-1 text-black hover-mobile-dropdown">Photos</li></Link>
                                            <Link href="/Gallery/Videos" onClick={handleMobileNav}><li className="py-1 text-black hover-mobile-dropdown">Videos</li></Link>

                                        </ul>
                                    )}
                                </li>


                                <Link href="/Contact" onClick={handleMobileNav}><li className="py-3 text-black hover-mobile-button cursor-pointer">CONTACT</li></Link>
                                {isAdminLoggedIn ? (
                                    <div className="flex flex-col gap-2 mt-3">

                                        <Link href="/admin/dashboard" onClick={handleMobileNav}>
                                            <li
                                                className="
          py-3
          text-center
          rounded-xl
          bg-gradient-to-r from-[#156445] to-[#0D6453]
          text-white
          font-bold
          shadow-md
        "
                                            >
                                                DASHBOARD
                                            </li>
                                        </Link>

                                        <button
                                            onClick={handleLogout}
                                            className="
        py-3
        rounded-xl
        bg-red-500
        text-white
        font-bold
      "
                                        >
                                            LOGOUT
                                        </button>

                                    </div>
                                ) : (
                                    <Link href="/admin/login" onClick={handleMobileNav}>
                                        <li
                                            className="
        py-3 mt-2
        text-center
        rounded-xl
        bg-gradient-to-r from-[#E4CC6F] to-[#d6b955]
        text-[#0D6453]
        font-bold
        shadow-md
        hover:scale-[1.02]
        transition
        cursor-pointer
      "
                                        >
                                            ADMIN LOGIN
                                        </li>
                                    </Link>
                                )}
                            </ul>
                        </div>
                    )}
                </div>
            </nav>
        </>
    );
}
