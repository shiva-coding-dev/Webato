import { LuxNavbar } from "./components/LuxNavbar";
import { LuxHero } from "./components/LuxHero";
import { LuxAbout } from "./components/LuxAbout";
import { LuxRooms } from "./components/LuxRooms";
import { LuxFooter } from "./components/LuxFooter";

function LuxoriaHome() {
    return (
        <div className="font-sans text-gray-900 bg-white">
            <LuxNavbar />
            <LuxHero />
            <LuxAbout />
            <LuxRooms />
            <LuxFooter />
        </div>
    );
}

export default LuxoriaHome;
