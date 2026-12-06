import React from "react";
import ContentWithImageBlock from "@/components/common/contentWithImage";
import aboutSideImg from "../../../../public/img/img-1.jpg";

const AboutSection = () => {
  const aboutContent = {
    heading: "About INFIKOR",
    title: "Your Strategic Partner in Health & Pharma Investments",
    description: `INFIKOR Holdings, headquartered in Dubai and established in 2022, is
            Link visionary investment and strategic management group focused on
            advancing global healthcare. Founded after the successful
            establishment of several high-performing pharmaceutical companies,
            INFIKOR was created to bring them together under Link unified,
            strategic umbrella—ensuring they grow efficiently, collaboratively,
            and sustainably.`,
    sideImg: aboutSideImg,
  };

  return (
    /* Common Content with Image Block */
    <ContentWithImageBlock data={aboutContent} page={"home"} />
  );
};

export default AboutSection;
