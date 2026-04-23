import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "../src/features/home/homePage";
import Login from "../src/features/auth/login";
import Register from "../src/features/auth/register";
import ProjectList from "../src/features/project/ProjectList";
import LoveCalculator from "../src/features/home/loveCalculator";
import MarriageCalculator from "../src/features/home/marriageCalculator";
import Horoscope from "../src/features/home/horoscope";
import Kundali from "../src/features/home/kundali";
import KundaliMilan from "../src/features/home/kundaliMilan";
import Vastu from "../src/features/home/vastu";
import Pujan from "../src/features/home/pujan";
import Rudraksha from "../src/features/home/rudraksha";
import Rings from "../src/features/home/rings";
import LalKitab from "../src/features/home/lalKitab";
import Katha from "../src/features/home/katha";
import Yoga from "../src/features/home/yoga";
import Meditation from "../src/features/home/meditation";
import Numerology from "../src/features/home/numerology";

function AppRoutes() {
	return (
		<Routes>
			<Route path="/" element={<HomePage />} />
			<Route path="/calculator/love" element={<LoveCalculator />} />
			<Route path="/calculator/marriage" element={<MarriageCalculator />} />
			<Route path="/services/horoscope" element={<Horoscope />} />
			<Route path="/services/kundli" element={<Kundali />} />
			<Route path="/services/kundali-milan" element={<KundaliMilan />} />
			<Route path="/services/vastu" element={<Vastu />} />
			<Route path="/services/pujan" element={<Pujan />} />
			<Route path="/services/rudraksha" element={<Rudraksha />} />
			<Route path="/services/rings" element={<Rings />} />
			<Route path="/services/lalkitab" element={<LalKitab />} />
			<Route path="/services/katha" element={<Katha />} />
			<Route path="/services/yoga" element={<Yoga />} />
			<Route path="/services/meditation" element={<Meditation />} />
			<Route path="/services/numerology" element={<Numerology />} />
			<Route path="/login" element={<Login />} />
			<Route path="/register" element={<Register />} />
			<Route path="/projects" element={<ProjectList />} />
			<Route path="*" element={<Navigate to="/" replace />} />
		</Routes>
	);
}

export default AppRoutes;
