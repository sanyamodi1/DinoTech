import React from "react";
import CompStyle1 from "./Compstyle1";
import Dinocart from "../assets/images/emiliano-vittoriosi-jovi7gRQjOs-unsplash 1.png";
import Rexmart from "../assets/images/cardmapr-nl-hTUZW7E7krg-unsplash 1.png";
import Dinoshops from "../assets/images/image 2.png";
import Dinotweet from "../assets/images/image 3.png";
import Dinosnap from "../assets/images/image 4.png";
import Rexconnect from "../assets/images/image 5.png";
import Dinotube from "../assets/images/pexels-cottonbro-5077421 1.png";
import Dinobeats from "../assets/images/pexels-ellis-1389429 1.png"
import Dinovids from "../assets/images/image 6.png";
import Rexshowcase from "../assets/images/pexels-photo-102061.jpeg";
import Circlestyle from "./Circlestyle";

const Projectemp = () => {
  return (
    <>
      <div className="gridproject mt-6 mb-[10%] grid grid-cols-[30%,34%,32%] grid-rows-[min-content] ">
     
      <CompStyle1 
        title="DINO-CART"
        image={Dinocart}
        techStack="HTML, CSS, JavaScript"
        ButtonText="Start Project"
        marginleft= '5%'
      />
      <CompStyle1 
        title="REX-MART"
        image={Rexmart}
        techStack="HTML, CSS, JavaScript"
        ButtonText="Start Project"
        imageHeight="65vh"
        imageWidth="27vw"
        marginleft= '0%'
        marginRight="0%"
      />
      <Circlestyle />
      <Circlestyle
      marginTop="10%"
      rotation="0"
      marginLeft="20%"    
    />
     <CompStyle1 
        title="DINO-SHOPS"
        image={Dinoshops}
        techStack="HTML, CSS, JavaScript"
        ButtonText="Start Project"
        imageHeight="65vh"
        imageWidth="27vw"
        marginleft= '0%'
        marginRight="0%"
        margintop="20%"
      />
      <CompStyle1 
        title="DINO-TWEET"
        image={Dinotweet}
        techStack="HTML, CSS, JavaScript"
        ButtonText="Start Project"
        marginLeft= '30%'
      />
      <CompStyle1 
        title="DINO-SNAP"
        image={Dinosnap}
        techStack="HTML, CSS, JavaScript"
        ButtonText="Start Project"
        marginLeft= '20%'
      />
      <Circlestyle rotation="90deg" />
      <CompStyle1 
        title="REX-CONNECT"
        image={Rexconnect}
        techStack="HTML, CSS, JavaScript"
        ButtonText="Start Project"
        marginLeft= '30%'
      />
      <CompStyle1 
        title="DINO-TUBE"
        image={Dinotube}
        techStack="HTML, CSS, JavaScript"
        ButtonText="Start Project"
        marginLeft= '20%'
      />
      <CompStyle1 
        title="DINO-BEATS"
        image={Dinobeats}
        techStack="HTML, CSS, JavaScript"
        ButtonText="Start Project"
        imageHeight="65vh"
        imageWidth="27vw"
        marginleft= '0%'
        marginRight="0%"
        margintop="20%"
      />
       <Circlestyle marginTop="70%" />

       <Circlestyle marginTop="0%" marginLeft="20%" rotation="0"/>

       <CompStyle1 
        title="DINO-VIDS"
        image={Dinovids}
        techStack="HTML, CSS, JavaScript"
        ButtonText="Start Project"
        imageHeight="65vh"
        imageWidth="27vw"
        marginleft= '0%'
        marginRight="0%"
        margintop="20%"
      />
      <CompStyle1 
        title="REX-SHOWCASE"
        image={Rexshowcase}
        techStack="HTML, CSS, JavaScript"
        ButtonText="Start Project"
        marginLeft= '20%'
      />
      </div>
    </>
  );
};

export default Projectemp;
