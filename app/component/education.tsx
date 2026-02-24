"use client";

export default function EducationExperience() {
  return (
    <section className="relative w-full min-h-screen text-white px-10 md:px-20 py-24 overflow-hidden">
    
      {/* Title */}
      <div className="text-center mb-24">
        <h2 className="text-3xl md:text-4xl font-bold tracking-wider">
          EDUCATION & EXPERIENCE
        </h2>
      </div>

      {/* Grid Layout */}
      <div className="grid md:grid-cols-3 gap-16">

        {/* Column 1 */}
        <div className="space-y-14">
          <p className="text-gray-400 text-sm tracking-widest">2019 - 2022</p>

          <div>
            <h3 className="text-2xl font-bold uppercase">
              Bachelor of Computer Application
            </h3>
            <p className="text-gray-500 mt-2">
              MG University
            </p>
          </div>

          
        </div>

        {/* Column 2 */}
        <div className="space-y-14">
          <p className="text-gray-400 text-sm tracking-widest">
            2022 - 2024
          </p>

          <div>
            <h3 className="text-2xl font-bold uppercase">
              Master of Computer Application
            </h3>
            <p className="text-gray-500 mt-2">
              MG University
            </p>
          </div>

         
         
        </div>

        {/* Column 3 */}
        <div className="space-y-14">
          <p className="text-gray-400 text-sm tracking-widest">
            2024 - Now
          </p>

          <div>
            <h3 className="text-2xl font-bold uppercase">
              Frontend Developer
            </h3>
            <p className="text-gray-500 mt-2">
              Voleergo Solutions LLP
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold uppercase">
              Software Developer - Intern
            </h3>
            <p className="text-gray-500 mt-2">
              Voleergo Solutions LLP
            </p>
          </div>

          
        </div>
      </div>
    </section>
  );
}