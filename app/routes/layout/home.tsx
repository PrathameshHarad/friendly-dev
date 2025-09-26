import { Outlet } from "react-router";
import Hero from "~/components/Hero";

const HomeLayout = () => {
  return (
    <>
      <Hero name="Prathamesh"></Hero>
      <section>
        <Outlet></Outlet>
      </section>
    </>
  );
};

export default HomeLayout;
