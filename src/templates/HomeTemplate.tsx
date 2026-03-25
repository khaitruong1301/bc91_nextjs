import Header from "../components/Header";
import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
type Props = {};

const HomeTemplate = (props: Props) => {
  return (
    <div>
      <Header></Header>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
};

export default HomeTemplate;
