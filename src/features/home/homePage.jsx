import Header from "../../components/layout/header";
import Navbar from "../../components/layout/navbar";
import Communication from "../../components/communication";
import Home from "./home";
import HomeThree from "./homeThree";
import HomeFour from "./homeFour";
import HomeFive from "./homeFive";
import HomeSix from "./homeSix";
import HomeSeven from "./homeSeven";
import HomeEight from "./homeEight";
import HomeNine from "../../components/layout/homeNine";

function HomePage() {
  return (
    <>
      <Header />
      <Navbar />
      <Home />
      <Communication />
      <HomeThree />
      <HomeFour />
      <HomeFive />
      <HomeSix />
      <HomeSeven />
      <HomeEight />
      <HomeNine />
    </>
  );
}

export default HomePage;
