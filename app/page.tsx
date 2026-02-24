import Image from "next/image";
import Imagesection from "./component/imagesection"
import Skills from "./component/skills"
import EducationExperience from "./component/education";

export default function Home() {
  return (
  <>
    <div className="h-full flex flex-col justify-center pt-10 leading-[12rem]">
      <h1 className="font-bold  uppercase text-[14rem] tracking-tight">
        PortFolio
      </h1>

      <div className=" flex justify-between">
        <h1 className="font-black uppercase text-[12rem] leading-[0.85] tracking-[-0.05em]">
          .WEB
        </h1>
        <div className="w-1/2 flex flex-col justify-center pl-40 pt-20 ">

          <div className="flex gap-6">
            <div>
              {/* <Image
                src="/icon-home.png"
                width={500}
                height={500}
                alt="icon"
                className="w-32 h-32 animate-slow-spin"
              /> */}
            </div>
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold uppercase">
                  ADHUL C SANJAY
                </h2>
                <h2 className="text-sm text-white/60 font-medium uppercase">
                  Frontend Developer | Next js, React, Javascript 
                </h2>
              </div>
              <p className="text-white/60 max-w-[26rem] text-sm leading-[1rem]">
                I love creating captivating and functional interfaces that
                evoke emotions and establish a strong connection between
                the product and the user.
              </p>
            </div>
          </div>

        </div>
      </div>
      

    </div>
    <Imagesection/>
    <Skills/>
    <EducationExperience/>
    </>

  );
}
