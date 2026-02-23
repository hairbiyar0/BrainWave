import Section from "./Section.jsx";
import {smallSphere, stars} from "../assets/index.js";
import PricingList from "./PricingList.jsx";
import { LeftLine, RightLine } from "./design/Pricing";




const Pricing = () => {
    return (
        <Section className="overflow-hidden z-1" id="pricing">
            <div className="container relative z-2">
                <div className="hidden relative justify-center mb-[6.5rem] lg:flex ">
                    <img
                    src={smallSphere}
                    width={255}
                    height={255}
                    alt="Sphere"
                    className="relative z-1"/>


                <div className="absolute top-1/2 left-1/2 w-[60rem] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                    <img
                        src={stars}
                        className="w-full"
                        width={950}
                        height={400}
                        alt="Stars"
                    />
                </div>
                </div>
                <div className="text-center flex items-center justify-center ">

                    <p className="body-2  font-bold text-n-3 mb-4">
                        Get started with Brainwave
                    </p>

                </div >
                    <h2 className="h1 text-center justify-center">
                        Pay once, use forever

                    </h2>
                <div className="relative">
                    <PricingList />
                    <LeftLine />
                    <RightLine />
                </div>
            </div>

        </Section>
    )
}

export default Pricing