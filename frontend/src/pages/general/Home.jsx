import React from "react";
import ReelsFeed from "../../components/ReelsFeed";

const Home = () => {
  return <ReelsFeed fetchSaved={false} showNav={true} />;
};

export default Home;
