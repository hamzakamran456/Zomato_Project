import React from "react";
import ReelsFeed from "../../components/ReelsFeed";

const Saved = () => {
  return <ReelsFeed fetchSaved={true} showNav={true} />;
};

export default Saved;
