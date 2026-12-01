
function Footer() {
  return (
    <footer className="w-full bg-[#161616] text-white">

      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center text-center py-12">

        {/* Website Name */}
        <h2 className="text-2xl font-bold mb-3 text-gray-300">
          Pro Edu
        </h2>

        {/* Address */}
        <p className="text-sm text-gray-300 leading-6">
          Office 41, Zawaya Building, Ghala Muscat,
          <br />
          Sultanate of Oman
        </p>

        {/* Privacy Policy */}
        <div className="flex items-center gap-2 text-sm text-gray-300 mt-2">
          <a href="#">Privacy Policy</a>
          <span>|</span>
          <a href="#">Terms of use</a>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-4 mt-4">
          <a href="#" className="w-8 h-8 rounded-full bg-[#292929] flex items-center justify-center">f</a>
          <a href="#" className="w-8 h-8 rounded-full bg-[#292929] flex items-center justify-center">♥</a>
          <a href="#" className="w-8 h-8 rounded-full bg-[#292929] flex items-center justify-center">in</a>
          <a href="#" className="w-8 h-8 rounded-full bg-[#292929] flex items-center justify-center">♪</a>
        </div>

      </div>
    </footer>
  )
}

export default Footer
